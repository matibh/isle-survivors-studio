import {
  FilesetResolver,
  TextToSpeech
} from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.2.3/audio_bundle.mjs';

const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.2.3/wasm';
const KOKORO_MODEL_URL = 'https://huggingface.co/litert-community/Kokoro-82M/resolve/main/kokoro_int8_gpu_fp16.litertlm';
const DEFAULT_VOICE = 'ef_dora';

let tts = null;
let initPromise = null;
let activeBackend = 'CPU';

function reportProgress(label, percent) {
  self.postMessage({ type: 'progress', label, percent });
}

// Ask MediaPipe for its ES-module WASM fileset (the default fileset is the
// classic importScripts variant and is incompatible with this module worker).
// Preload that module so ModuleFactory is present before TextToSpeech starts.
async function prepareAudioFileset() {
  const resolved = await FilesetResolver.forAudioTasks(WASM_URL, true);
  const loaderPath = resolved.wasmLoaderPath;

  if (typeof self.ModuleFactory !== 'function') {
    if (!loaderPath) {
      throw new Error('MediaPipe no entregó la ruta del cargador WebAssembly (wasmLoaderPath).');
    }

    reportProgress('Preparando runtime WebAssembly de MediaPipe…', 8);
    const loaderModule = await import(loaderPath);
    const factory = loaderModule.ModuleFactory ||
      loaderModule.default?.ModuleFactory ||
      (typeof loaderModule.default === 'function' ? loaderModule.default : null);

    if (typeof factory === 'function') {
      self.ModuleFactory = factory;
    }
  }

  if (typeof self.ModuleFactory !== 'function') {
    throw new Error('MediaPipe no pudo registrar ModuleFactory. No se pudo iniciar el runtime WebAssembly.');
  }

  // The factory is now present on the worker global. Removing this path stops
  // MediaPipe from trying to load the same script through importScripts().
  const fileset = { ...resolved };
  delete fileset.wasmLoaderPath;
  return fileset;
}

async function createEngine(audioFileset, modelUrl, delegate) {
  return TextToSpeech.createFromOptions(audioFileset, {
    baseOptions: {
      modelAssetPath: modelUrl,
      delegate
    },
    defaultVoiceId: DEFAULT_VOICE,
    speakingRate: 1.02,
    targetBucket: 128
  });
}

async function initialize() {
  if (tts) return tts;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    reportProgress('Preparando el motor neural Kokoro…', 3);
    const audioFileset = await prepareAudioFileset();

    reportProgress('Descargando modelo Kokoro · aprox. 295 MB la primera vez…', 12);
    // MediaPipe's GPU delegate uses CPU fallback for the neural vocoder when
    // WebGPU is unavailable, so one official model bundle supports both paths.
    tts = await createEngine(audioFileset, KOKORO_MODEL_URL, 'GPU');
    activeBackend = 'GPU con fallback automático a CPU';

    const voices = await tts.listVoices();
    const spanishVoices = voices
      .filter((voice) => String(voice.locale || '').toLowerCase().startsWith('es'))
      .map((voice) => ({
        voiceId: voice.voiceId,
        displayName: voice.displayName,
        locale: voice.locale
      }));

    if (!voices.some((voice) => voice.voiceId === DEFAULT_VOICE)) {
      throw new Error('El modelo Kokoro se cargó, pero no contiene la voz española ef_dora.');
    }

    reportProgress('Kokoro listo · voz Dora en español', 100);
    self.postMessage({
      type: 'ready',
      engine: 'Kokoro-82M',
      voiceId: DEFAULT_VOICE,
      backend: activeBackend,
      voices: spanishVoices
    });
    return tts;
  })();

  try {
    return await initPromise;
  } catch (error) {
    initPromise = null;
    tts?.close?.();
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
      const voiceId = data.voiceId || DEFAULT_VOICE;
      const result = await engine.synthesize(String(data.text || '').trim(), { voiceId });
      const audio = result?.samples;
      if (!audio?.length) {
        throw new Error('Kokoro no devolvió audio para esta frase.');
      }
      const transferable = audio instanceof Float32Array ? audio : Float32Array.from(audio);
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
