let FFmpegClass = null;
let fetchFile = null;
let toBlobURL = null;
let pipeline = null;
let env = null;

const $ = (id) => document.getElementById(id);
const state = {
  file: null,
  videoUrl: null,
  duration: 0,
  segments: [],
  transcript: '',
  transcriptChunks: [],
  ffmpeg: null,
  transcriber: null,
  activeSegmentId: null,
  toastTimer: null,
  outputUrl: null,
  modelReady: false,
  imageProvider: 'open',
  googleCx: '',
  googleScriptPromise: null,
  googleSearchRendered: false
};

const els = {
  input: $('videoInput'), drop: $('dropZone'), fileRow: $('fileRow'), fileName: $('fileName'), fileSize: $('fileSize'),
  remove: $('removeVideo'), analyze: $('analyzeBtn'), progress: $('progressWrap'), progressLabel: $('progressLabel'),
  progressPercent: $('progressPercent'), progressBar: $('progressBar'), progressDetail: $('progressDetail'),
  transcriptBlock: $('transcriptBlock'), transcript: $('transcriptText'), toggleTranscript: $('toggleTranscript'), redetect: $('redetectBtn'),
  segmentsPanel: $('segmentsPanel'), segmentsEmpty: $('segmentsEmpty'), segmentList: $('segmentList'), addSegment: $('addSegment'),
  video: $('videoPreview'), placeholder: $('stagePlaceholder'), overlay: $('previewOverlay'), previewImage: $('previewImage'),
  previewLabel: $('previewLabel'), currentTime: $('currentTime'), duration: $('videoDuration'), timelineTrack: $('timelineTrack'),
  timelineCount: $('timelineCount'), timelineEnd: $('timelineEnd'), export: $('exportBtn'), exportStatus: $('exportStatus'),
  toast: $('toast'), modal: $('imageModal'), modalTitle: $('modalTitle'), modalSubtitle: $('modalSubtitle'),
  imageSearch: $('imageSearchInput'), imageSearchBtn: $('imageSearchBtn'), imageResults: $('imageResults'),
  openSearchTab: $('openSearchTab'), googleSearchTab: $('googleSearchTab'), providerDescription: $('providerDescription'),
  googleSetup: $('googleSetup'), googleCxInput: $('googleCxInput'), saveGoogleCx: $('saveGoogleCx'),
  googleSearchResults: $('googleSearchResults'),
  closeModal: $('closeModal'), googleFallback: $('googleFallback'), localImageInput: $('localImageInput')
};

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function formatTime(value) {
  const seconds = Math.max(0, Number(value) || 0);
  const mm = Math.floor(seconds / 60).toString().padStart(2, '0');
  const ss = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mm}:${ss}`;
}
function formatSize(bytes) {
  if (!bytes) return '0 MB';
  return bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => els.toast.classList.remove('show'), 3400);
}
function setProgress(label, percent, detail = '') {
  els.progress.classList.remove('hidden');
  els.progressLabel.textContent = label;
  els.progressPercent.textContent = `${Math.round(percent)}%`;
  els.progress.querySelector('.progress-track')?.classList.remove('indeterminate');
  els.progressBar.style.width = `${Math.max(0, Math.min(100, percent))}%`;
  els.progressDetail.textContent = detail;
}
function setIndeterminateProgress(label, detail = '') {
  els.progress.classList.remove('hidden');
  els.progressLabel.textContent = label;
  els.progressPercent.textContent = '';
  els.progress.querySelector('.progress-track')?.classList.add('indeterminate');
  els.progressBar.style.width = '32%';
  els.progressDetail.textContent = detail;
}
function normalizeText(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function releaseSegmentImages() {
  for (const segment of state.segments) {
    if (segment.image?.localUrl) URL.revokeObjectURL(segment.image.localUrl);
  }
}

function loadVideo(file) {
  if (!file || !file.type.startsWith('video/')) {
    toast('Elegí un archivo de video válido.');
    return;
  }
  releaseSegmentImages();
  if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
  if (state.outputUrl) URL.revokeObjectURL(state.outputUrl);
  state.file = file;
  state.videoUrl = URL.createObjectURL(file);
  state.outputUrl = null;
  state.duration = 0;
  state.segments = [];
  state.transcript = '';
  state.transcriptChunks = [];
  els.analyze.disabled = true;
  els.addSegment.disabled = true;
  els.video.src = state.videoUrl;
  els.video.classList.remove('hidden');
  els.placeholder.classList.add('hidden');
  els.overlay.classList.add('hidden');
  els.fileRow.classList.remove('hidden');
  els.fileName.textContent = file.name;
  els.fileSize.textContent = formatSize(file.size);
  els.export.disabled = true;
  els.transcriptBlock.classList.add('hidden');
  els.progress.classList.add('hidden');
  els.exportStatus.classList.add('hidden');
  renderSegments();
  renderTimeline();
  toast('Video cargado. Preparando sus datos…');
}

els.input.addEventListener('change', (event) => loadVideo(event.target.files?.[0]));
els.drop.addEventListener('dragover', (event) => { event.preventDefault(); els.drop.classList.add('dragover'); });
els.drop.addEventListener('dragleave', () => els.drop.classList.remove('dragover'));
els.drop.addEventListener('drop', (event) => {
  event.preventDefault(); els.drop.classList.remove('dragover');
  loadVideo(event.dataTransfer.files?.[0]);
});
els.remove.addEventListener('click', () => {
  releaseSegmentImages();
  if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
  if (state.outputUrl) URL.revokeObjectURL(state.outputUrl);
  els.input.value = '';
  state.file = null; state.videoUrl = null; state.outputUrl = null; state.segments = []; state.transcript = ''; state.transcriptChunks = []; state.duration = 0;
  els.video.pause(); els.video.removeAttribute('src'); els.video.load();
  els.video.classList.add('hidden'); els.placeholder.classList.remove('hidden'); els.overlay.classList.add('hidden');
  els.fileRow.classList.add('hidden'); els.analyze.disabled = true; els.addSegment.disabled = true; els.export.disabled = true;
  els.progress.classList.add('hidden'); els.transcriptBlock.classList.add('hidden'); els.exportStatus.classList.add('hidden');
  renderSegments(); renderTimeline();
});
els.video.addEventListener('loadedmetadata', () => {
  state.duration = Number.isFinite(els.video.duration) ? els.video.duration : 0;
  els.analyze.disabled = !state.file || state.duration <= 0;
  els.addSegment.disabled = !state.file || state.duration <= 0;
  els.duration.textContent = formatTime(state.duration);
  els.timelineEnd.textContent = formatTime(state.duration);
  renderTimeline();
});
els.video.addEventListener('error', () => {
  if (state.file) toast('El navegador no pudo leer los metadatos de este video. Probá con un MP4 H.264.');
});
els.video.addEventListener('timeupdate', updatePreview);
els.toggleTranscript.addEventListener('click', () => els.transcript.classList.toggle('hidden'));
els.transcript.addEventListener('input', () => { state.transcript = els.transcript.value; });
els.addSegment.addEventListener('click', () => {
  if (!state.file) return;
  const start = Math.max(0, Math.min(els.video.currentTime || 0, Math.max(0, state.duration - 1)));
  const end = Math.max(start + 1, state.duration || start + 10);
  state.segments.push({ id: crypto.randomUUID(), rank: null, label: 'Nuevo producto', start, end, image: null });
  state.segments.sort((a, b) => a.start - b.start);
  renderSegments(); renderTimeline(); toast('Segmento agregado.');
});

async function getFFmpeg() {
  if (state.ffmpeg) return state.ffmpeg;
  const [ffmpegModule, utilModule] = await Promise.all([
    import('@ffmpeg/ffmpeg'),
    import('@ffmpeg/util')
  ]);
  FFmpegClass = ffmpegModule.FFmpeg;
  fetchFile = utilModule.fetchFile;
  toBlobURL = utilModule.toBlobURL;
  const ffmpeg = new FFmpegClass();
  ffmpeg.on('log', ({ message }) => {
    if (message && /error/i.test(message)) console.warn('[FFmpeg]', message);
  });
  ffmpeg.on('progress', ({ progress }) => {
    if (Number.isFinite(progress)) setProgress('Preparando el video…', 15 + progress * 80, 'FFmpeg está montando las imágenes sobre el video original.');
  });
  setProgress('Cargando motor de video…', 5, 'Descargando FFmpeg.wasm la primera vez.');
  const base = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm';
  const coreURL = await toBlobURL(`${base}/ffmpeg-core.js`, 'text/javascript');
  const wasmURL = await toBlobURL(`${base}/ffmpeg-core.wasm`, 'application/wasm');
  await ffmpeg.load({ coreURL, wasmURL });
  state.ffmpeg = ffmpeg;
  return ffmpeg;
}

function decodeWavToFloat32(buffer) {
  const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  if (view.getUint32(0, true) !== 0x46464952 || view.getUint32(8, true) !== 0x45564157) {
    throw new Error('FFmpeg no generó un WAV válido.');
  }
  let offset = 12, format = 1, channels = 1, bits = 16, dataOffset = -1, dataSize = 0, sampleRate = 16000;
  while (offset + 8 <= view.byteLength) {
    const id = view.getUint32(offset, false);
    const size = view.getUint32(offset + 4, true);
    const start = offset + 8;
    if (id === 0x666d7420) {
      format = view.getUint16(start, true);
      channels = view.getUint16(start + 2, true);
      sampleRate = view.getUint32(start + 4, true);
      bits = view.getUint16(start + 14, true);
    } else if (id === 0x64617461) {
      dataOffset = start; dataSize = size; break;
    }
    offset = start + size + (size % 2);
  }
  if (dataOffset < 0 || format !== 1 || ![16, 32].includes(bits)) throw new Error('Formato de audio WAV no compatible.');
  const bytesPerSample = bits / 8;
  const sampleCount = Math.floor(dataSize / bytesPerSample / channels);
  const samples = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    let sum = 0;
    for (let ch = 0; ch < channels; ch++) {
      const pos = dataOffset + (i * channels + ch) * bytesPerSample;
      sum += bits === 16 ? view.getInt16(pos, true) / 32768 : view.getFloat32(pos, true);
    }
    samples[i] = sum / channels;
  }
  return { samples, sampleRate };
}

async function getTranscriber() {
  if (state.transcriber) return state.transcriber;
  if (!pipeline || !env) {
    const transformers = await import('@huggingface/transformers');
    pipeline = transformers.pipeline;
    env = transformers.env;
  }
  env.allowLocalModels = false;
  env.useBrowserCache = true;
  if (env.backends?.onnx?.wasm) env.backends.onnx.wasm.numThreads = 1;
  const progress_callback = (event) => {
    if (event?.status === 'initiate' || event?.status === 'download') {
      setIndeterminateProgress(
        'Descargando modelo de transcripción…',
        event.file ? `Preparando ${event.file}` : 'Preparando archivos de Whisper Base.'
      );
    } else if (event?.status === 'progress') {
      // Transformers.js 3.x reports progress per file. It resets for each
      // ONNX file, so show bytes for the active file instead of a fake total.
      const file = event.file || 'Archivo del modelo';
      const loaded = Number.isFinite(event.loaded) ? `${(event.loaded / 1048576).toFixed(1)} MB` : '';
      const total = Number.isFinite(event.total) ? `${(event.total / 1048576).toFixed(1)} MB` : '';
      const size = loaded && total ? ` · ${loaded} / ${total}` : '';
      setIndeterminateProgress('Descargando modelo de transcripción…', `${file}${size}`);
    } else if (event?.status === 'ready') {
      setProgress('Modelo listo…', 43, 'Whisper Base está preparado. Iniciando transcripción.');
    }
  };
  if (navigator.gpu) {
    try {
      state.transcriber = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-base', {
        device: 'webgpu', dtype: 'q4', progress_callback
      });
    } catch (gpuError) {
      console.warn('Whisper Base no pudo iniciar en WebGPU; se usará WASM:', gpuError);
      setIndeterminateProgress('Cambiando al modo compatible…', 'Cargando Whisper Base para continuar sin aceleración GPU.');
      state.transcriber = null;
    }
  }
  if (!state.transcriber) {
    state.transcriber = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-base', {
      dtype: 'q8', progress_callback
    });
  }
  state.modelReady = true;
  return state.transcriber;
}

function timeForTextOffset(chunks, offset, totalTextLength, duration) {
  let cursor = 0;
  for (const chunk of chunks || []) {
    const part = String(chunk.text || '');
    const chunkStart = cursor;
    const chunkEnd = chunkStart + part.length;
    if (offset <= chunkEnd) {
      const timestamp = chunk.timestamp;
      if (Array.isArray(timestamp) && Number.isFinite(timestamp[0])) {
        const from = Math.max(0, timestamp[0]);
        const to = Number.isFinite(timestamp[1]) ? Math.max(from, timestamp[1]) : from;
        const fraction = part.length > 0
          ? Math.min(1, Math.max(0, (offset - chunkStart) / part.length))
          : 0;
        return Math.min(duration, from + (to - from) * fraction);
      }
      break;
    }
    cursor = chunkEnd;
  }
  return totalTextLength > 0
    ? Math.min(duration, Math.max(0, duration * offset / totalTextLength))
    : 0;
}
function extractBrandBeforeMarca(text) {
  const source = String(text || '').trim().replace(/^[\s:–—-]+/, '');
  const marker = /\bmarca\b/i.exec(source);
  if (!marker || marker.index === 0) return '';

  // In this transcript format, the brand name is spoken immediately before "Marca".
  let brand = source.slice(0, marker.index).trim();
  brand = brand.replace(/[,.;:!?]+$/, '').trim();
  const leadingIntro = /^(?:(?:tenemos|es|está|esta|va|elegimos|elegí|elegi|encontramos|queda|será|sera|se lo lleva|se lo queda|es para|va para|queda para|vamos con|seguimos con|pasamos a|le toca a|corresponde a|se trata de)\s+)/i;
  brand = brand.replace(leadingIntro, '').trim();
  return brand.split(/\s+/).slice(0, 5).join(' ').trim();
}

function extractProduct(textAfterCue) {
  const brand = extractBrandBeforeMarca(textAfterCue);
  if (brand) return brand;

  let candidate = String(textAfterCue || '').trim().replace(/^[\s:–—-]+/, '');
  const leadingIntro = /^(?:(?:tenemos|es|est[aá]|va|elegimos|eleg[ií]|encontramos|queda|ser[aá]|se lo lleva|se lo queda|es para|va para|queda para|vamos con|seguimos con|pasamos a|le toca a|corresponde a|se trata de)\s+)(?:(?:el|la|los|las|un|una|a|al|para|del|de)\s+)?/i;
  candidate = candidate.replace(leadingIntro, '');
  candidate = candidate.replace(/^(?:el|la|los|las|un|una|a|al|para|del|de|alfajor(?:es)?|marca)\s+/i, '');
  candidate = candidate.split(/[,.;:!?\n]/)[0];
  candidate = candidate.split(/\b(?:es|est[aá]|son|fue|tiene|tienen|viene|trae|pero|porque|ya que|con su|muy conocido|muy famoso|uno de|una de)\b/i)[0];
  candidate = candidate.trim().split(/\s+/).slice(0, 5).join(' ').trim();
  return candidate || 'Producto por identificar';
}
function detectRankedSegments(text, chunks, duration) {
  const numberToken = '(?:10|[1-9]|diez|nueve|ocho|siete|seis|cinco|cuatro|tres|dos|uno|una)';
  const ordinalToken = '(?:primer|primero|primera|segundo|segunda|tercer|tercero|tercera|cuarto|cuarta|quinto|quinta|sexto|sexta|s[eé]ptimo|s[eé]ptima|octavo|octava|noveno|novena|d[eé]cimo|d[eé]cima)';
  const rankToken = '(?:' + numberToken.slice(3, -1) + '|' + ordinalToken.slice(3, -1) + ')';

  const explicitPattern = new RegExp(
    `\\b(?:puesto|posici[oó]n|lugar)\\s*(?:(?:n[uú]mero|n[º°])\\s*)?(${rankToken})\\b|\\b(${ordinalToken})\\s+(?:puesto|posici[oó]n|lugar)\\b`,
    'gi'
  );
  const topPattern = new RegExp(`\\btop\\s*(?:(?:n[uú]mero|n[º°])\\s*)?(${rankToken})\\b`, 'gi');

  const explicitMatches = [...text.matchAll(explicitPattern)];
  const matches = explicitMatches.length ? explicitMatches : [...text.matchAll(topPattern)];
  if (!matches.length) return [];

  const numberMap = {
    uno: 1, una: 1, primer: 1, primero: 1, primera: 1,
    dos: 2, segundo: 2, segunda: 2,
    tres: 3, tercer: 3, tercero: 3, tercera: 3,
    cuatro: 4, cuarto: 4, cuarta: 4,
    cinco: 5, quinto: 5, quinta: 5,
    seis: 6, sexto: 6, sexta: 6,
    siete: 7, 'septimo': 7, 'septima': 7,
    ocho: 8, octavo: 8, octava: 8,
    nueve: 9, noveno: 9, novena: 9,
    diez: 10, decimo: 10, decima: 10
  };

  return matches.map((match, index) => {
    const rankWord = normalizeText(match[1] || match[2] || '');
    const rank = Number(rankWord) || numberMap[rankWord] || null;
    const from = match.index + match[0].length;
    const to = matches[index + 1]?.index ?? Math.min(text.length, from + 180);
    const excerpt = text.slice(from, to);
    const start = timeForTextOffset(chunks, match.index, text.length, duration);
    const nextStart = matches[index + 1]
      ? timeForTextOffset(chunks, matches[index + 1].index, text.length, duration)
      : duration;
    const end = Math.max(start + 0.7, nextStart || duration);
    return {
      id: crypto.randomUUID(),
      rank,
      label: extractProduct(excerpt),
      start: Math.min(start, duration),
      end: Math.min(Math.max(end, start + 0.7), duration),
      image: null
    };
  })
    .filter((segment, index, list) =>
      segment.end > segment.start &&
      list.findIndex(other => other.rank === segment.rank && Math.abs(other.start - segment.start) < 2) === index
    )
    .sort((a, b) => a.start - b.start);
}
els.analyze.addEventListener('click', async () => {
  if (!state.file) return;
  els.analyze.disabled = true;
  els.export.disabled = true;
  try {
    const ffmpeg = await getFFmpeg();
    setProgress('Leyendo el audio del video…', 12, 'Separando la pista de audio localmente.');
    const sourceName = `isle-survivors-studio-source-${Date.now()}.mp4`;
    const audioName = `isle-survivors-studio-audio-${Date.now()}.wav`;
    await ffmpeg.writeFile(sourceName, await fetchFile(state.file));
    await ffmpeg.exec([
      '-i', sourceName,
      '-vn',
      '-af', 'highpass=f=70,lowpass=f=7600,dynaudnorm=f=150:g=12',
      '-ac', '1',
      '-ar', '16000',
      '-c:a', 'pcm_s16le',
      '-f', 'wav',
      audioName
    ]);
    const wavBytes = await ffmpeg.readFile(audioName);
    const decoded = decodeWavToFloat32(wavBytes);
    await ffmpeg.deleteFile(sourceName);
    await ffmpeg.deleteFile(audioName);
    const transcriber = await getTranscriber();
    setProgress('Transcribiendo el video…', 48, 'Whisper está escuchando el audio. Puede tardar varios minutos.');
    const output = await transcriber(decoded.samples, {
      sampling_rate: decoded.sampleRate,
      chunk_length_s: 30,
      stride_length_s: 5,
      return_timestamps: true, // Segment timestamps work with this ONNX model; word timestamps require cross-attention outputs.
      language: 'spanish',
      task: 'transcribe',
      num_beams: 1
    });
    state.transcript = String(output.text || '').trim();
    els.transcript.value = state.transcript;
    els.transcriptBlock.classList.remove('hidden');
    const chunks = Array.isArray(output.chunks) ? output.chunks : [];
    state.transcriptChunks = chunks;
    state.segments = detectRankedSegments(state.transcript, chunks, state.duration);
    setProgress('Buscando imágenes para cada puesto…', 75, 'Consultando Openverse y Wikimedia Commons.');
    renderSegments(); renderTimeline();
    if (state.segments.length) {
      for (let i = 0; i < state.segments.length; i += 2) {
        const batch = state.segments.slice(i, i + 2);
        await Promise.all(batch.map(async (segment) => {
          const item = await findFirstImage(segment.label);
          if (item) segment.image = item;
        }));
        renderSegments();
        renderTimeline();
      }
      setProgress('Análisis completado', 100, `${state.segments.length} segmentos detectados. Revisá nombres, imágenes y tiempos.`);
      els.export.disabled = !state.segments.some(segment => segment.image);
      toast(`Listo: detectamos ${state.segments.length} puestos.`);
    } else {
      setProgress('Transcripción completada', 100, 'No detectamos una estructura Top N. Podés agregar los segmentos manualmente.');
      els.addSegment.disabled = false;
      toast('Transcripción lista. Agregá manualmente los segmentos que quieras ilustrar.');
    }
  } catch (error) {
    console.error(error);
    setProgress('No se pudo completar el análisis', 100, error.message || 'Error inesperado.');
    toast(`Error: ${error.message || 'No se pudo analizar el video.'}`);
  } finally {
    els.analyze.disabled = false;
  }
});

async function redetectFromTranscript() {
  if (!state.file) return;
  const editedTranscript = els.transcript.value.trim();
  if (!editedTranscript) {
    toast('La transcripción está vacía.');
    return;
  }

  els.redetect.disabled = true;
  const previous = [...state.segments];
  state.transcript = editedTranscript;

  try {
    const detected = detectRankedSegments(editedTranscript, state.transcriptChunks, state.duration);
    if (!detected.length) {
      state.segments = previous.filter(segment => segment.rank === null);
      renderSegments();
      renderTimeline();
      toast('No encontré puestos en el texto. Revisá que diga “puesto 5”, “lugar 4” o “top 3”.');
      return;
    }

    const ranked = detected.map(segment => {
      const old = previous.find(item =>
        item.rank === segment.rank && Math.abs(item.start - segment.start) < 5
      );
      const sameLabel = old && normalizeText(old.label) === normalizeText(segment.label);
      return { ...segment, image: sameLabel ? old.image : null };
    });
    const manual = previous.filter(segment => segment.rank === null);
    state.segments = [...ranked, ...manual].sort((a, b) => a.start - b.start);
    renderSegments();
    renderTimeline();

    const pending = state.segments.filter(segment => segment.rank !== null && !segment.image);
    for (let i = 0; i < pending.length; i += 2) {
      await Promise.all(pending.slice(i, i + 2).map(async segment => {
        const image = await findFirstImage(segment.label);
        if (image) segment.image = image;
      }));
      renderSegments();
      renderTimeline();
    }

    toast(`Detección actualizada: ${ranked.length} puestos.`);
  } catch (error) {
    console.error(error);
    toast(`No se pudieron actualizar los puestos: ${error.message}`);
  } finally {
    els.redetect.disabled = false;
    updateExportState();
  }
}
els.redetect.addEventListener('click', redetectFromTranscript);

async function searchImages(query, limit = 9) {
  const response = await fetch(`/api/search-images?q=${encodeURIComponent(query)}&limit=${limit}`, {
    headers: { Accept: 'application/json' }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || 'No se pudo buscar imágenes.');
  return Array.isArray(payload.results) ? payload.results : [];
}
async function findFirstImage(label) {
  const clean = String(label || '').trim();
  if (!clean || clean === 'Producto por identificar') return null;
  try {
    const results = await searchImages(`${clean} producto Argentina`, 6);
    return results[0] || null;
  } catch (error) {
    console.warn('Image search failed:', error);
    return null;
  }
}
function proxyImageUrl(url) {
  return `/api/image-proxy?url=${encodeURIComponent(url)}`;
}
function renderSegments() {
  const segments = [...state.segments].sort((a, b) => a.start - b.start);
  els.segmentsEmpty.classList.toggle('hidden', segments.length > 0);
  els.segmentList.innerHTML = segments.map(segment => {
    const imageSource = segment.image?.localUrl || (segment.image?.thumbnail ? proxyImageUrl(segment.image.thumbnail) : '');
    const image = imageSource ? `<img src="${escapeHtml(imageSource)}" alt="" loading="lazy" onerror="this.remove()">` : '▧';
    const rankText = segment.rank ? `TOP ${segment.rank}` : 'SEGMENTO';
    const source = segment.image ? `${escapeHtml(segment.image.provider)} · ${escapeHtml(segment.image.license || 'Licencia no informada')}` : 'Sin imagen elegida';
    return `<article class="segment-card" data-id="${escapeHtml(segment.id)}">
      <div class="segment-main">
        <div class="segment-thumb">${image}</div>
        <div class="segment-fields">
          <div class="segment-topline"><span class="rank-pill">${rankText}</span><span class="segment-time">${formatTime(segment.start)} – ${formatTime(segment.end)}</span><button class="segment-delete" data-action="delete" title="Eliminar segmento">×</button></div>
          <div class="segment-input-row"><input class="segment-input" data-field="label" value="${escapeHtml(segment.label)}" aria-label="Nombre del producto"><button class="image-pick" data-action="image">${segment.image ? 'Cambiar imagen' : '＋ Buscar imagen'}</button></div>
          <div class="timing-row"><span>Desde</span><input data-field="start" type="number" min="0" max="${state.duration || 9999}" step="0.1" value="${Number(segment.start).toFixed(1)}"><span>Hasta</span><input data-field="end" type="number" min="0" max="${state.duration || 9999}" step="0.1" value="${Number(segment.end).toFixed(1)}"><span>seg.</span></div>
        </div>
      </div>
      <div class="segment-foot"><span>${source}</span>${segment.image?.pageUrl ? `<a href="${escapeHtml(segment.image.pageUrl)}" target="_blank" rel="noreferrer">Ver fuente ↗</a>` : '<span>—</span>'}</div>
    </article>`;
  }).join('');
  els.segmentList.querySelectorAll('.segment-card').forEach(card => {
    const id = card.dataset.id;
    const labelInput = card.querySelector('[data-field="label"]');
    const startInput = card.querySelector('[data-field="start"]');
    const endInput = card.querySelector('[data-field="end"]');
    labelInput.addEventListener('change', () => updateSegment(id, { label: labelInput.value.trim() || 'Producto por identificar' }));
    startInput.addEventListener('change', () => updateTiming(id, Number(startInput.value), null));
    endInput.addEventListener('change', () => updateTiming(id, null, Number(endInput.value)));
    card.querySelector('[data-action="delete"]').addEventListener('click', () => {
      state.segments = state.segments.filter(item => item.id !== id);
      renderSegments(); renderTimeline(); updateExportState();
    });
    card.querySelector('[data-action="image"]').addEventListener('click', () => openImageModal(id));
  });
  updateExportState();
}
function updateSegment(id, patch) {
  const item = state.segments.find(segment => segment.id === id);
  if (item) Object.assign(item, patch);
  renderTimeline(); updatePreview(); updateExportState();
}
function updateTiming(id, startValue, endValue) {
  const item = state.segments.find(segment => segment.id === id);
  if (!item) return;
  const start = startValue === null ? item.start : Math.max(0, Math.min(Number(startValue) || 0, state.duration));
  const end = endValue === null ? item.end : Math.max(0, Math.min(Number(endValue) || 0, state.duration));
  if (end <= start) { toast('El final del segmento debe ser posterior al inicio.'); renderSegments(); return; }
  item.start = start; item.end = end;
  renderSegments(); renderTimeline(); updatePreview();
}
function updateExportState() {
  els.export.disabled = !state.file || !state.segments.some(segment => segment.image?.thumbnail || segment.image?.file);
}
function renderTimeline() {
  const segments = [...state.segments].sort((a, b) => a.start - b.start);
  els.timelineCount.textContent = `${segments.length} segmento${segments.length === 1 ? '' : 's'}`;
  els.timelineEnd.textContent = formatTime(state.duration);
  if (!segments.length || !state.duration) {
    els.timelineTrack.innerHTML = '<div class="timeline-empty">Los segmentos aparecerán acá</div>';
    return;
  }
  const html = segments.map(segment => {
    const left = Math.max(0, Math.min(100, (segment.start / state.duration) * 100));
    const width = Math.max(0.5, Math.min(100 - left, ((segment.end - segment.start) / state.duration) * 100));
    const title = segment.rank ? `Top ${segment.rank} · ${segment.label}` : segment.label;
    return `<div class="timeline-segment" style="left:${left.toFixed(3)}%;width:${width.toFixed(3)}%;${segment.image ? '' : 'filter:saturate(.2);opacity:.55'}" title="${escapeHtml(title)}"><span>${escapeHtml(title)}</span></div>`;
  }).join('');
  els.timelineTrack.innerHTML = html;
}
function updatePreview() {
  const current = els.video.currentTime || 0;
  els.currentTime.textContent = formatTime(current);
  const segment = state.segments.find(item => item.image && current >= item.start && current <= item.end);
  if (segment?.image?.thumbnail || segment?.image?.localUrl) {
    els.previewImage.src = segment.image.localUrl || proxyImageUrl(segment.image.thumbnail);
    els.previewLabel.textContent = `${segment.rank ? `TOP ${segment.rank} · ` : ''}${segment.label}`;
    els.overlay.classList.remove('hidden');
  } else {
    els.overlay.classList.add('hidden');
  }
}

function openImageModal(id) {
  const segment = state.segments.find(item => item.id === id);
  if (!segment) return;
  state.activeSegmentId = id;
  const query = `${segment.label} producto Argentina`;
  els.modalTitle.textContent = segment.rank ? `Top ${segment.rank} · ${segment.label}` : segment.label;
  els.modalSubtitle.textContent = 'Elegí una imagen para mostrar durante este segmento.';
  els.imageSearch.value = query;
  els.googleFallback.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
  els.imageResults.innerHTML = '<div class="image-empty">Buscando imágenes…</div>';
  els.modal.classList.remove('hidden');
  setImageProvider('open', false);
  performImageSearch();
}

function selectImageForActiveSegment(image) {
  const segment = state.segments.find(item => item.id === state.activeSegmentId);
  if (!segment) return;
  segment.image = image;
  renderSegments(); renderTimeline(); updatePreview(); updateExportState();
  els.modal.classList.add('hidden');
  toast('Imagen agregada al segmento.');
}

function setImageProvider(provider, runSearch = true) {
  state.imageProvider = provider === 'google' ? 'google' : 'open';
  const isGoogle = state.imageProvider === 'google';
  els.openSearchTab.classList.toggle('active', !isGoogle);
  els.googleSearchTab.classList.toggle('active', isGoogle);
  els.openSearchTab.setAttribute('aria-selected', String(!isGoogle));
  els.googleSearchTab.setAttribute('aria-selected', String(isGoogle));
  els.imageResults.classList.toggle('hidden', isGoogle);
  els.googleSetup.classList.toggle('hidden', !isGoogle || Boolean(localStorage.getItem('isle-survivors-studio_google_cx')));
  els.googleSearchResults.classList.toggle('hidden', !isGoogle || !localStorage.getItem('isle-survivors-studio_google_cx'));
  els.providerDescription.textContent = isGoogle
    ? 'Resultados de Google Programmable Search · licencia no verificada'
    : 'Openverse + Wikimedia Commons · resultados sin filtro de licencia';
  if (isGoogle) {
    const cx = localStorage.getItem('isle-survivors-studio_google_cx') || '';
    els.googleCxInput.value = cx;
    if (runSearch && cx) runGoogleImageSearch(els.imageSearch.value.trim());
  } else if (runSearch) {
    performImageSearch();
  }
}

function googleImageResultsReady(gname, query, promos, results, resultsDiv) {
  if (gname !== 'isle-survivors-studio-google') return false;
  const grid = document.createElement('div');
  grid.className = 'image-results google-image-grid';
  for (const result of results || []) {
    const thumbnail = result.thumbnailImage?.url || result.image?.url;
    if (!thumbnail || !/^https:\/\//i.test(thumbnail)) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'image-result';
    const img = document.createElement('img');
    img.src = proxyImageUrl(thumbnail);
    img.alt = result.titleNoFormatting || result.title || query || 'Imagen de Google';
    img.loading = 'lazy';
    img.onerror = () => { img.style.opacity = '.2'; };
    const copy = document.createElement('div');
    copy.className = 'image-result-copy';
    const title = document.createElement('strong');
    title.textContent = result.titleNoFormatting || result.title || 'Imagen sin título';
    const source = document.createElement('small');
    source.textContent = result.visibleUrl || result.contextUrl || 'Google Imágenes';
    const license = document.createElement('small');
    license.textContent = 'Google · licencia no informada';
    copy.append(title, source, license);
    button.append(img, copy);
    button.addEventListener('click', () => selectImageForActiveSegment({
      id: `google-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: result.titleNoFormatting || result.title || query || 'Imagen de Google',
      creator: result.visibleUrl || result.contextUrl || 'Google Imágenes',
      provider: 'Google Imágenes',
      license: 'No informada por Google',
      licenseUrl: '',
      thumbnail,
      imageUrl: result.image?.url || thumbnail,
      pageUrl: result.contextUrl || result.url || ''
    }));
    grid.appendChild(button);
  }
  resultsDiv.replaceChildren(grid);
  if (!grid.children.length) {
    const empty = document.createElement('div');
    empty.className = 'image-empty';
    empty.textContent = 'Google no devolvió imágenes para esta búsqueda.';
    resultsDiv.appendChild(empty);
  }
  return true;
}

function loadGoogleSearchEngine(cx) {
  if (state.googleScriptPromise) {
    if (state.googleCx && state.googleCx !== cx) {
      return Promise.reject(new Error('Para cambiar el ID de Google, recargá Isle Survivors Studio y conectá el nuevo ID.'));
    }
    return state.googleScriptPromise;
  }
  state.googleCx = cx;
  state.googleScriptPromise = new Promise((resolve, reject) => {
    window.__gcse = {
      parsetags: 'explicit',
      searchCallbacks: {
        image: { ready: googleImageResultsReady }
      },
      initializationCallback: () => {
        try {
          if (!window.google?.search?.cse?.element) throw new Error('Google no terminó de inicializar el buscador.');
          window.google.search.cse.element.render({
            div: 'googleSearchResults',
            tag: 'searchresults-only',
            gname: 'isle-survivors-studio-google',
            attributes: {
              enableImageSearch: 'true',
              defaultToImageSearch: 'true',
              disableWebSearch: 'true',
              imageSearchLayout: 'column',
              imageSearchResultSetSize: 'large',
              safeSearch: 'active'
            }
          });
          resolve();
        } catch (error) {
          reject(error);
        }
      }
    };
    const script = document.createElement('script');
    script.id = 'isle-survivors-studio-google-cse-script';
    script.async = true;
    script.src = `https://cse.google.com/cse.js?cx=${encodeURIComponent(cx)}`;
    script.onerror = () => reject(new Error('No se pudo cargar Google Programmable Search. Revisá tu conexión o el ID cx.'));
    document.head.appendChild(script);
  });
  return state.googleScriptPromise;
}

async function runGoogleImageSearch(query) {
  if (!query) return;
  const cx = localStorage.getItem('isle-survivors-studio_google_cx') || '';
  if (!cx) {
    els.googleSetup.classList.remove('hidden');
    els.googleSearchResults.classList.add('hidden');
    els.imageResults.classList.add('hidden');
    els.providerDescription.textContent = 'Pegá tu ID cx para activar Google Imágenes dentro del selector.';
    return;
  }
  els.googleSetup.classList.add('hidden');
  els.googleSearchResults.classList.remove('hidden');
  els.googleSearchResults.innerHTML = '<div class="image-empty">Conectando con Google Imágenes…</div>';
  els.imageSearchBtn.disabled = true;
  try {
    await loadGoogleSearchEngine(cx);
    let element = null;
    for (let attempt = 0; attempt < 40 && !element; attempt++) {
      element = window.google?.search?.cse?.element?.getElement('isle-survivors-studio-google') || null;
      if (!element) await new Promise(resolve => setTimeout(resolve, 150));
    }
    if (!element) throw new Error('Google no pudo preparar el bloque de resultados. Verificá que el motor tenga habilitada la búsqueda de imágenes.');
    element.execute(query);
  } catch (error) {
    els.googleSearchResults.innerHTML = `<div class="image-empty">${escapeHtml(error.message)}</div>`;
  } finally {
    els.imageSearchBtn.disabled = false;
  }
}

async function performImageSearch() {
  if (state.imageProvider === 'google') {
    await runGoogleImageSearch(els.imageSearch.value.trim());
    return;
  }
  const query = els.imageSearch.value.trim();
  if (!query) return;
  els.imageSearchBtn.disabled = true;
  els.imageResults.innerHTML = '<div class="image-empty">Buscando en Openverse y Wikimedia Commons…</div>';
  els.googleFallback.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
  try {
    const results = await searchImages(query, 16);
    if (!results.length) {
      els.imageResults.innerHTML = '<div class="image-empty">No encontramos imágenes en Openverse ni Wikimedia. Cambiá la búsqueda o probá la pestaña Google Imágenes.</div>';
      return;
    }
    els.imageResults.innerHTML = results.map((result, index) => `<button class="image-result" data-index="${index}" type="button">
      <img src="${escapeHtml(proxyImageUrl(result.thumbnail))}" alt="${escapeHtml(result.title)}" loading="lazy" onerror="this.style.opacity='.2'">
      <div class="image-result-copy"><strong>${escapeHtml(result.title)}</strong><small>${escapeHtml(result.provider)} · ${escapeHtml(result.license)}</small><small>${escapeHtml(result.creator)}</small></div>
    </button>`).join('');
    els.imageResults.querySelectorAll('.image-result').forEach((button, index) => button.addEventListener('click', () => selectImageForActiveSegment(results[index])));
  } catch (error) {
    els.imageResults.innerHTML = `<div class="image-empty">${escapeHtml(error.message)}. Podés probar otra búsqueda.</div>`;
  } finally {
    els.imageSearchBtn.disabled = false;
  }
}

function connectGoogleSearch() {
  const cx = els.googleCxInput.value.trim();
  if (!cx || !/^[a-zA-Z0-9:_-]{8,180}$/.test(cx)) {
    toast('Pegá un ID cx válido de Google Programmable Search Engine.');
    return;
  }
  localStorage.setItem('isle-survivors-studio_google_cx', cx);
  setImageProvider('google', true);
}
els.localImageInput.addEventListener('change', () => {
  const file = els.localImageInput.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  const segment = state.segments.find(item => item.id === state.activeSegmentId);
  if (!segment) return;
  if (segment.image?.localUrl) URL.revokeObjectURL(segment.image.localUrl);
  segment.image = {
    id: `local-${crypto.randomUUID()}`, provider: 'Archivo local', title: file.name,
    thumbnail: '', localUrl: URL.createObjectURL(file), file, pageUrl: '',
    creator: 'Imagen aportada por el usuario', license: 'Verificar derechos de uso'
  };
  renderSegments(); renderTimeline(); updatePreview(); updateExportState();
  els.modal.classList.add('hidden');
  els.localImageInput.value = '';
  toast('Imagen local agregada. Revisá sus derechos antes de publicar.');
});
els.imageSearchBtn.addEventListener('click', performImageSearch);
els.imageSearch.addEventListener('keydown', (event) => { if (event.key === 'Enter') performImageSearch(); });
els.openSearchTab.addEventListener('click', () => setImageProvider('open'));
els.googleSearchTab.addEventListener('click', () => setImageProvider('google'));
els.saveGoogleCx.addEventListener('click', connectGoogleSearch);
els.closeModal.addEventListener('click', () => els.modal.classList.add('hidden'));
els.modal.addEventListener('click', (event) => { if (event.target === els.modal) els.modal.classList.add('hidden'); });

async function exportVideo() {
  const segments = [...state.segments]
    .filter(segment => (segment.image?.thumbnail || segment.image?.file) && segment.end > segment.start)
    .sort((a, b) => a.start - b.start);
  if (!state.file || !segments.length) return;

  els.export.disabled = true;
  els.exportStatus.classList.remove('hidden');
  els.exportStatus.textContent = 'Iniciando renderizado…';

  const ffmpegFiles = [];
  try {
    const ffmpeg = await getFFmpeg();
    if (!ffmpeg) throw new Error('FFmpeg no está disponible.');

    setProgress('Preparando el video…', 8, 'Copiando el MP4 original al motor de edición local.');
    const sourceName = `isle-survivors-studio-export-source-${Date.now()}.mp4`;
    ffmpegFiles.push(sourceName);
    await ffmpeg.writeFile(sourceName, await fetchFile(state.file));

    const args = ['-i', sourceName];
    setProgress('Preparando imágenes…', 14, 'Descargando miniaturas y preparando las capas visuales.');
    let index = 1;

    for (const segment of segments) {
      let bytes;
      let contentType;
      if (segment.image.file) {
        bytes = new Uint8Array(await segment.image.file.arrayBuffer());
        contentType = segment.image.file.type;
      } else {
        const response = await fetch(proxyImageUrl(segment.image.thumbnail));
        if (!response.ok) throw new Error(`No se pudo cargar la imagen de ${segment.label}. Probá elegir otra.`);
        bytes = new Uint8Array(await response.arrayBuffer());
        contentType = response.headers.get('content-type') || '';
      }

      if (!bytes.length) throw new Error(`La imagen de ${segment.label} está vacía.`);
      const extension = contentType.includes('png') ? 'png' : contentType.includes('webp') ? 'webp' : contentType.includes('gif') ? 'gif' : 'jpg';
      const name = `isle-survivors-studio-image-${Date.now()}-${index}.${extension}`;
      ffmpegFiles.push(name);
      await ffmpeg.writeFile(name, bytes);
      args.push('-loop', '1', '-i', name);
      index += 1;
    }

    const filters = ['[0:v]setpts=PTS-STARTPTS[v0]'];
    segments.forEach((segment, i) => {
      const inputNo = i + 1;
      const imageTag = `[img${i + 1}]`;
      const outputTag = `[v${i + 1}]`;
      const start = Math.max(0, segment.start).toFixed(2);
      const end = Math.min(state.duration, segment.end).toFixed(2);
      const enable = `between(t\\,${start}\\,${end})`;
      filters.push(`[${inputNo}:v]scale=720:960:force_original_aspect_ratio=decrease,format=rgba${imageTag}`);
      filters.push(`[v${i}]${imageTag}overlay=(W-w)/2:(H-h)/2:enable='${enable}'${outputTag}`);
    });

    const outputName = `isle-survivors-studio-export-${Date.now()}.mp4`;
    ffmpegFiles.push(outputName);
    args.push(
      '-filter_complex', filters.join(';'),
      '-map', `[v${segments.length}]`,
      '-map', '0:a?',
      '-c:v', 'libx264',
      '-preset', 'ultrafast',
      '-crf', '23',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '160k',
      '-t', String(Math.max(0.1, state.duration)),
      '-movflags', '+faststart',
      outputName
    );

    setProgress('Renderizando MP4…', 20, 'Las imágenes aparecen y desaparecen siguiendo los tiempos de cada puesto.');
    await ffmpeg.exec(args);

    const result = await ffmpeg.readFile(outputName);
    if (!result?.length) throw new Error('FFmpeg terminó sin generar un archivo de video.');
    const blob = new Blob([result], { type: 'video/mp4' });
    if (state.outputUrl) URL.revokeObjectURL(state.outputUrl);
    state.outputUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = state.outputUrl;
    link.download = `${state.file.name.replace(/\.[^.]+$/, '')}-isle-survivors-studio.mp4`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setProgress('Exportación completada', 100, 'El MP4 se descargó en tu computadora.');
    els.exportStatus.textContent = `Listo · ${formatSize(blob.size)} · ${segments.length} imágenes sincronizadas.`;
    toast('MP4 exportado correctamente.');
  } catch (error) {
    console.error(error);
    els.exportStatus.textContent = `No se pudo exportar: ${error.message}`;
    toast(`Error de exportación: ${error.message}`);
  } finally {
    if (state.ffmpeg) {
      for (const fileName of ffmpegFiles) {
        try { await state.ffmpeg.deleteFile(fileName); } catch { /* Archivo temporal ya eliminado. */ }
      }
    }
    updateExportState();
  }
}
els.export.addEventListener('click', exportVideo);

// Keep browser navigation lightweight: large videos never leave this tab/device.
window.addEventListener('beforeunload', () => {
  if (state.videoUrl) URL.revokeObjectURL(state.videoUrl);
  if (state.outputUrl) URL.revokeObjectURL(state.outputUrl);
});
