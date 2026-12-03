let ortRuntime = null;
let phonemizer = null;
let modelConfig = null;
let session = null;
let runtimeOutput = '';

const VOICE_BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_MX/claude/high';
const MODEL_FILE = 'es_MX-claude-high.onnx';
const CONFIG_FILE = MODEL_FILE + '.json';
const PIPER_BASE = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/';
const ORT_BASE = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/';

function progress(label, percent) {
  self.postMessage({ type: 'progress', label, percent });
}

const MODEL_CACHE_DB = 'isle-survivors-studio-piper-model-cache';
const MODEL_CACHE_STORE = 'models';
let modelCacheDbPromise = null;

function openModelCache() {
  if (!self.indexedDB) return Promise.resolve(null);
  if (!modelCacheDbPromise) {
    modelCacheDbPromise = new Promise((resolve, reject) => {
      const request = self.indexedDB.open(MODEL_CACHE_DB, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(MODEL_CACHE_STORE)) db.createObjectStore(MODEL_CACHE_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('No se pudo abrir la caché local.'));
      request.onblocked = () => reject(new Error('La caché local está bloqueada por otra pestaña.'));
    }).catch((error) => {
      modelCacheDbPromise = null;
      throw error;
    });
  }
  return modelCacheDbPromise;
}

async function readCachedModel(url) {
  try {
    const db = await openModelCache();
    if (!db) return null;
    const cached = await new Promise((resolve, reject) => {
      const transaction = db.transaction(MODEL_CACHE_STORE, 'readonly');
      const request = transaction.objectStore(MODEL_CACHE_STORE).get(url);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error('No se pudo leer la caché local.'));
      transaction.onabort = () => reject(transaction.error || new Error('Se interrumpió la lectura de caché.'));
    });
    return cached instanceof ArrayBuffer && cached.byteLength > 0 ? cached : null;
  } catch (error) {
    self.postMessage({ type: 'warning', message: 'No se pudo leer la caché TTS: ' + (error.message || error) });
    return null;
  }
}

async function writeCachedModel(url, buffer) {
  try {
    const db = await openModelCache();
    if (!db) return false;
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(MODEL_CACHE_STORE, 'readwrite');
      transaction.objectStore(MODEL_CACHE_STORE).put(buffer, url);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error('No se pudo guardar el modelo.'));
      transaction.onabort = () => reject(transaction.error || new Error('Se interrumpió el guardado del modelo.'));
    });
    return true;
  } catch (error) {
    self.postMessage({ type: 'warning', message: 'No se pudo guardar la caché TTS: ' + (error.message || error) });
    return false;
  }
}

async function fetchModel(url) {
  const cached = await readCachedModel(url);
  if (cached) {
    progress('Modelo Claude recuperado de caché local', 88);
    return cached;
  }

  const response = await fetch(url, { cache: 'force-cache' });
  if (!response.ok) throw new Error('No se pudo descargar Claude (español de México) calidad alta (' + response.status + ').');
  if (!response.body?.getReader) {
    const buffer = await response.arrayBuffer();
    await writeCachedModel(url, buffer);
    return buffer;
  }
  const reader = response.body.getReader();
  const total = Number(response.headers.get('content-length')) || 0;
  let loaded = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    const downloadPercent = total ? 8 + 78 * Math.min(1, loaded / total) : Math.min(82, 8 + loaded / 1000000);
    progress('Descargando voz Claude · ' + Math.round(loaded / 1048576) + ' MB', downloadPercent);
  }
  const bytes = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  const buffer = bytes.buffer;
  const cachedSuccessfully = await writeCachedModel(url, buffer);
  if (cachedSuccessfully) progress('Modelo Claude guardado para próximas visitas', 88);
  return buffer;
}

async function initialize() {
  if (session) return;
  progress('Descargando el motor TTS…', 2);
  importScripts(ORT_BASE + 'ort.min.js', PIPER_BASE + 'piper_phonemize.js');
  progress('Preparando el fonemizador…', 6);
  ortRuntime = self.ort;
  if (!ortRuntime?.InferenceSession || typeof self.createPiperPhonemize !== 'function') {
    throw new Error('No se pudo iniciar el motor de voz en segundo plano.');
  }
  ortRuntime.env.allowLocalModels = false;
  ortRuntime.env.wasm.numThreads = 1;
  ortRuntime.env.wasm.wasmPaths = ORT_BASE;

  progress('Inicializando el conversor de texto a voz…', 8);
  phonemizer = await self.createPiperPhonemize({
    print: (message) => { runtimeOutput = String(message || '').trim(); },
    printErr: (message) => self.postMessage({ type: 'warning', message: String(message || '') }),
    locateFile: (filename) => PIPER_BASE + filename
  });

  progress('Cargando el perfil de voz Claude…', 10);
  const configResponse = await fetch(VOICE_BASE + '/' + CONFIG_FILE, { cache: 'force-cache' });
  if (!configResponse.ok) throw new Error('No se pudo cargar la configuración de Claude (' + configResponse.status + ').');
  modelConfig = await configResponse.json();
  progress('Descargando el modelo neuronal de Claude…', 12);
  const buffer = await fetchModel(VOICE_BASE + '/' + MODEL_FILE);
  progress('Cargando el modelo en memoria (puede tardar un poco)…', 90);
  session = await ortRuntime.InferenceSession.create(buffer, {
    executionProviders: ['wasm'],
    // Basic graph optimization starts faster and uses less memory on typical PCs.
    graphOptimizationLevel: 'basic'
  });
  progress('Voz Claude lista', 100);
  self.postMessage({ type: 'ready' });
}

async function synthesize(text) {
  runtimeOutput = '';
  phonemizer.callMain([
    '-l',
    modelConfig.espeak.voice,
    '--input',
    JSON.stringify([{ text: String(text || '').trim() }]),
    '--espeak_data',
    '/espeak-ng-data'
  ]);
  if (!runtimeOutput) throw new Error('El fonemizador no devolvió una transcripción.');
  const phonemeIds = JSON.parse(runtimeOutput).phoneme_ids;
  if (!Array.isArray(phonemeIds) || !phonemeIds.length) throw new Error('No se pudieron convertir las palabras a fonemas.');

  const feeds = {
    input: new ortRuntime.Tensor('int64', BigInt64Array.from(phonemeIds, (value) => BigInt(value)), [1, phonemeIds.length]),
    input_lengths: new ortRuntime.Tensor('int64', BigInt64Array.from([BigInt(phonemeIds.length)])),
    scales: new ortRuntime.Tensor('float32', [
      // Perfil de locución dinámica: algo más de variación y un ritmo apenas más ágil.
      Math.min(0.78, (Number(modelConfig.inference.noise_scale) || 0.667) * 1.05),
      Math.max(0.95, (Number(modelConfig.inference.length_scale) || 1) * 0.97),
      Math.min(0.88, (Number(modelConfig.inference.noise_w) || 0.8) * 1.05)
    ])
  };
  if (Object.keys(modelConfig.speaker_id_map || {}).length) {
    feeds.sid = new ortRuntime.Tensor('int64', BigInt64Array.from([0n]));
  }
  const result = await session.run(feeds);
  const output = result.output?.data;
  if (!output?.length) throw new Error('El motor de voz no generó audio.');
  const audio = output instanceof Float32Array ? output.slice() : Float32Array.from(output);
  return { audio, sampleRate: Number(modelConfig.audio.sample_rate) || 22050 };
}

self.onmessage = async (event) => {
  const data = event.data || {};
  if (data.type === 'init') {
    try { await initialize(); }
    catch (error) { self.postMessage({ type: 'error', id: null, error: error?.message || String(error) }); }
    return;
  }
  if (data.type === 'synthesize') {
    try {
      if (!session) await initialize();
      const result = await synthesize(data.text);
      self.postMessage({ type: 'audio', id: data.id, audio: result.audio, sampleRate: result.sampleRate }, [result.audio.buffer]);
    } catch (error) {
      self.postMessage({ type: 'error', id: data.id, error: error?.message || String(error) });
    }
  }
};
