/*
 * Kokoro worker (ES module).
 * MediaPipe's public web bundle is ESM. The WASM module loader must also be
 * selected explicitly so it never relies on importScripts inside this worker.
 */
const MEDIA_PIPE_BASES = [
  'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.2.3',
  'https://unpkg.com/@mediapipe/tasks-audio@1.2.3'
];
const KOKORO_MODEL_URL = 'https://huggingface.co/litert-community/Kokoro-82M/resolve/main/kokoro_int8_gpu_fp16.litertlm';
const DEFAULT_VOICE = 'ef_dora';

let tts = null;
let initPromise = null;
let mediaPipePromise = null;

function reportProgress(label, percent, indeterminate = false) {
  self.postMessage({ type: 'progress', label, percent, indeterminate });
}

async function loadMediaPipe() {
  if (mediaPipePromise) return mediaPipePromise;

  mediaPipePromise = (async () => {
    const failures = [];

    for (const baseUrl of MEDIA_PIPE_BASES) {
      try {
        reportProgress('Cargando runtime de voz · MediaPipe ES module…', 3);

        const mediaPipe = await import(baseUrl + '/audio_bundle.mjs');
        const FilesetResolver = mediaPipe.FilesetResolver;
        const TextToSpeech = mediaPipe.TextToSpeech;

        if (typeof FilesetResolver?.forAudioTasks !== 'function' ||
            typeof TextToSpeech?.createFromOptions !== 'function') {
          throw new Error('El bundle se descargó, pero no exporta FilesetResolver y TextToSpeech.');
        }

        reportProgress('Preparando WebAssembly modular…', 6);
        // useModule=true selects audio_wasm_module_internal.js/.wasm.
        // This is required in a module worker; the classic loader uses importScripts.
        const audioFileset = await FilesetResolver.forAudioTasks(baseUrl + '/wasm', true);

        return { TextToSpeech, audioFileset, source: baseUrl };
      } catch (error) {
        failures.push(baseUrl + ': ' + (error?.message || String(error)));
      }
    }

    mediaPipePromise = null;
    throw new Error(
      'No se pudo inicializar MediaPipe Tasks Audio desde los CDN disponibles. ' +
      failures.join(' | ')
    );
  })();

  try {
    return await mediaPipePromise;
  } catch (error) {
    mediaPipePromise = null;
    throw error;
  }
}

async function initialize() {
  if (tts) return tts;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const runtime = await loadMediaPipe();

    reportProgress('Descargando modelo Kokoro · aprox. 295 MB la primera vez…', null, true);
    tts = await runtime.TextToSpeech.createFromOptions(runtime.audioFileset, {
      baseOptions: {
        modelAssetPath: KOKORO_MODEL_URL,
        delegate: 'GPU'
      },
      defaultVoiceId: DEFAULT_VOICE,
      speakingRate: 1.02,
      targetBucket: 128
    });

    const voices = await tts.listVoices();
    const available = voices.map((voice) => voice.voiceId);
    const missing = ['ef_dora', 'em_alex', 'em_santa'].filter((id) => !available.includes(id));

    if (missing.length) {
      throw new Error('El modelo Kokoro no incluye las voces requeridas: ' + missing.join(', '));
    }

    const spanishVoices = voices
      .filter((voice) => String(voice.locale || '').toLowerCase().startsWith('es'))
      .map((voice) => ({
        voiceId: voice.voiceId,
        displayName: voice.displayName,
        locale: voice.locale
      }));

    reportProgress('Kokoro listo · Dora + Alex en español', 100);
    self.postMessage({
      type: 'ready',
      engine: 'Kokoro-82M',
      voiceId: DEFAULT_VOICE,
      backend: 'MediaPipe WASM modular',
      mediaPipeSource: runtime.source,
      voices: spanishVoices
    });
    return tts;
  })();

  try {
    return await initPromise;
  } catch (error) {
    initPromise = null;
    try { tts?.close?.(); } catch {}
    tts = null;
    throw error;
  }
}

self.onmessage = async (event) => {
  const data = event.data || {};

  if (data.type === 'init') {
    try {
      await initialize();
    } catch (error) {
      self.postMessage({
        type: 'error',
        id: null,
        error: error?.message || String(error)
      });
    }
    return;
  }

  if (data.type === 'synthesize') {
    try {
      const engine = await initialize();
      const result = await engine.synthesize(String(data.text || '').trim(), {
        voiceId: data.voiceId || DEFAULT_VOICE
      });
      const audio = result?.samples;

      if (!audio?.length) {
        throw new Error('Kokoro no devolvió audio para esta frase.');
      }

      const transferable = audio instanceof Float32Array
        ? audio
        : Float32Array.from(audio);

      self.postMessage({
        type: 'audio',
        id: data.id,
        audio: transferable,
        sampleRate: Number(result.sampleRateHz) || 24000
      }, [transferable.buffer]);
    } catch (error) {
      self.postMessage({
        type: 'error',
        id: data.id,
        error: error?.message || String(error)
      });
    }
  }
};

self.addEventListener('close', () => {
  try { tts?.close?.(); } catch {}
  tts = null;
});
