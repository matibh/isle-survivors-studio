/* Classic worker: MediaPipe's WASM glue registers ModuleFactory through importScripts(). */
importScripts('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.2.3/audio_bundle.js');
const FilesetResolver = self.FilesetResolver || self.mediapipe?.FilesetResolver;
const TextToSpeech = self.TextToSpeech || self.mediapipe?.TextToSpeech;
const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-audio@1.2.3/wasm';
const KOKORO_MODEL_URL = 'https://huggingface.co/litert-community/Kokoro-82M/resolve/main/kokoro_int8_gpu_fp16.litertlm';
const DEFAULT_VOICE = 'ef_dora';
let tts = null;
let initPromise = null;
function reportProgress(label, percent, indeterminate = false) { self.postMessage({ type: 'progress', label, percent, indeterminate }); }
async function initialize() {
  if (tts) return tts;
  if (initPromise) return initPromise;
  initPromise = (async () => {
    if (!FilesetResolver || !TextToSpeech) throw new Error('No se pudo cargar MediaPipe Tasks Audio desde jsDelivr.');
    reportProgress('Preparando runtime WebAssembly de MediaPipe…', 5);
    const audioFileset = await FilesetResolver.forAudioTasks(WASM_URL);
    reportProgress('Descargando modelo Kokoro · aprox. 295 MB la primera vez…', null, true);
    tts = await TextToSpeech.createFromOptions(audioFileset, {
      baseOptions: { modelAssetPath: KOKORO_MODEL_URL, delegate: 'GPU' },
      defaultVoiceId: DEFAULT_VOICE, speakingRate: 1.02, targetBucket: 128
    });
    const voices = await tts.listVoices();
    const available = voices.map((voice) => voice.voiceId);
    const missing = ['ef_dora', 'em_alex'].filter((id) => !available.includes(id));
    if (missing.length) throw new Error('El modelo Kokoro no incluye las voces requeridas: ' + missing.join(', '));
    const spanishVoices = voices.filter((voice) => String(voice.locale || '').toLowerCase().startsWith('es'))
      .map((voice) => ({ voiceId: voice.voiceId, displayName: voice.displayName, locale: voice.locale }));
    reportProgress('Kokoro listo · Dora + Alex en español', 100);
    self.postMessage({ type: 'ready', engine: 'Kokoro-82M', voiceId: DEFAULT_VOICE, backend: 'MediaPipe WebAssembly', voices: spanishVoices });
    return tts;
  })();
  try { return await initPromise; }
  catch (error) { initPromise = null; try { tts?.close?.(); } catch {} tts = null; throw error; }
}
self.onmessage = async (event) => {
  const data = event.data || {};
  if (data.type === 'init') {
    try { await initialize(); } catch (error) { self.postMessage({ type: 'error', id: null, error: error?.message || String(error) }); }
    return;
  }
  if (data.type === 'synthesize') {
    try {
      const engine = await initialize();
      const result = await engine.synthesize(String(data.text || '').trim(), { voiceId: data.voiceId || DEFAULT_VOICE });
      const audio = result?.samples;
      if (!audio?.length) throw new Error('Kokoro no devolvió audio para esta frase.');
      const transferable = audio instanceof Float32Array ? audio : Float32Array.from(audio);
      self.postMessage({ type: 'audio', id: data.id, audio: transferable, sampleRate: Number(result.sampleRateHz) || 24000 }, [transferable.buffer]);
    } catch (error) { self.postMessage({ type: 'error', id: data.id, error: error?.message || String(error) }); }
  }
};
self.addEventListener('close', () => { try { tts?.close?.(); } catch {} tts = null; });
