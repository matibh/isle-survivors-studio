let THREE = null;
let JSZip = null;
let fetchFileFn = null;
let toBlobURLFn = null;
let spanishTtsPipeline = null;

const $ = (id) => document.getElementById(id);
const W = 1080;
const H = 1920;
const KOKORO_VOICE_CATALOG = [
  {
    "id": "af_alloy",
    "name": "Alloy",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_aoede",
    "name": "Aoede",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_bella",
    "name": "Bella",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_heart",
    "name": "Heart",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_jessica",
    "name": "Jessica",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_kore",
    "name": "Kore",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_nicole",
    "name": "Nicole",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_nova",
    "name": "Nova",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_river",
    "name": "River",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_sarah",
    "name": "Sarah",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "af_sky",
    "name": "Sky",
    "locale": "English (US)",
    "gender": "female"
  },
  {
    "id": "am_adam",
    "name": "Adam",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_echo",
    "name": "Echo",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_eric",
    "name": "Eric",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_fenrir",
    "name": "Fenrir",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_liam",
    "name": "Liam",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_michael",
    "name": "Michael",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_onyx",
    "name": "Onyx",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_puck",
    "name": "Puck",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "am_santa",
    "name": "Santa",
    "locale": "English (US)",
    "gender": "male"
  },
  {
    "id": "bf_alice",
    "name": "Alice",
    "locale": "English (UK)",
    "gender": "female"
  },
  {
    "id": "bf_emma",
    "name": "Emma",
    "locale": "English (UK)",
    "gender": "female"
  },
  {
    "id": "bf_isabella",
    "name": "Isabella",
    "locale": "English (UK)",
    "gender": "female"
  },
  {
    "id": "bf_lily",
    "name": "Lily",
    "locale": "English (UK)",
    "gender": "female"
  },
  {
    "id": "bm_daniel",
    "name": "Daniel",
    "locale": "English (UK)",
    "gender": "male"
  },
  {
    "id": "bm_fable",
    "name": "Fable",
    "locale": "English (UK)",
    "gender": "male"
  },
  {
    "id": "bm_george",
    "name": "George",
    "locale": "English (UK)",
    "gender": "male"
  },
  {
    "id": "bm_lewis",
    "name": "Lewis",
    "locale": "English (UK)",
    "gender": "male"
  },
  {
    "id": "ef_dora",
    "name": "Dora",
    "locale": "Español",
    "gender": "female"
  },
  {
    "id": "em_alex",
    "name": "Alex",
    "locale": "Español",
    "gender": "male"
  },
  {
    "id": "em_santa",
    "name": "Santa",
    "locale": "Español",
    "gender": "male"
  },
  {
    "id": "ff_siwis",
    "name": "Siwis",
    "locale": "Français",
    "gender": "female"
  },
  {
    "id": "hf_alpha",
    "name": "Alpha",
    "locale": "Hindi",
    "gender": "female"
  },
  {
    "id": "hf_beta",
    "name": "Beta",
    "locale": "Hindi",
    "gender": "female"
  },
  {
    "id": "hm_omega",
    "name": "Omega",
    "locale": "Hindi",
    "gender": "male"
  },
  {
    "id": "hm_psi",
    "name": "Psi",
    "locale": "Hindi",
    "gender": "male"
  },
  {
    "id": "if_sara",
    "name": "Sara",
    "locale": "Italiano",
    "gender": "female"
  },
  {
    "id": "im_nicola",
    "name": "Nicola",
    "locale": "Italiano",
    "gender": "male"
  },
  {
    "id": "jf_alpha",
    "name": "Alpha",
    "locale": "日本語",
    "gender": "female"
  },
  {
    "id": "jf_gongitsune",
    "name": "Gongitsune",
    "locale": "日本語",
    "gender": "female"
  },
  {
    "id": "jf_nezumi",
    "name": "Nezumi",
    "locale": "日本語",
    "gender": "female"
  },
  {
    "id": "jf_tebukuro",
    "name": "Tebukuro",
    "locale": "日本語",
    "gender": "female"
  },
  {
    "id": "jm_kumo",
    "name": "Kumo",
    "locale": "日本語",
    "gender": "male"
  },
  {
    "id": "pf_dora",
    "name": "Dora",
    "locale": "Português (Brasil)",
    "gender": "female"
  },
  {
    "id": "pm_alex",
    "name": "Alex",
    "locale": "Português (Brasil)",
    "gender": "male"
  },
  {
    "id": "pm_santa",
    "name": "Santa",
    "locale": "Português (Brasil)",
    "gender": "male"
  },
  {
    "id": "zf_xiaobei",
    "name": "Xiaobei",
    "locale": "中文（普通话）",
    "gender": "female"
  },
  {
    "id": "zf_xiaoni",
    "name": "Xiaoni",
    "locale": "中文（普通话）",
    "gender": "female"
  },
  {
    "id": "zf_xiaoxiao",
    "name": "Xiaoxiao",
    "locale": "中文（普通话）",
    "gender": "female"
  },
  {
    "id": "zf_xiaoyi",
    "name": "Xiaoyi",
    "locale": "中文（普通话）",
    "gender": "female"
  },
  {
    "id": "zm_yunjian",
    "name": "Yunjian",
    "locale": "中文（普通话）",
    "gender": "male"
  },
  {
    "id": "zm_yunxi",
    "name": "Yunxi",
    "locale": "中文（普通话）",
    "gender": "male"
  },
  {
    "id": "zm_yunxia",
    "name": "Yunxia",
    "locale": "中文（普通话）",
    "gender": "male"
  },
  {
    "id": "zm_yunyang",
    "name": "Yunyang",
    "locale": "中文（普通话）",
    "gender": "male"
  }
];
const state = {
  project: null,
  images: new Map(),
  videos: new Map(),
  urls: [],
  audioUrls: { narration: '', music: '' },
  audioFiles: { narration: null, music: null },
  previewAudio: { narration: null, music: null },
  assetBlobs: new Map(),
  selectedId: null,
  currentTime: 0,
  playing: false,
  frame: 0,
  playStartedAt: 0,
  playOffset: 0,
  renderer: null,
  threeWorld: null,
  pixelCanvas: null,
  pixelContext: null,
  ffmpeg: null,
  exporting: false,
  renderStyleOverride: null,
  renderedVersions: [],
  selectedOutputStyle: 'pixel-8bit',
  ffmpegProgressStart: 72,
  ffmpegProgressSpan: 27,
  audioGenerating: false,
  exportMode: 'selected',
  isleModels: null,
  skeletonClone: null
};

const ui = {
  input: $('studioProjectInput'),
  template: $('studioTemplateBtn'),
  list: $('sceneList'),
  timeline: $('sceneTimeline'),
  timelineDuration: $('sceneTimelineDuration'),
  count: $('sceneCountLabel'),
  saveProject: $('studioSaveProjectBtn'),
  split: $('sceneSplitBtn'),
  duplicate: $('sceneDuplicateBtn'),
  add: $('addSceneBtn'),
  canvas: $('sceneCanvas'),
  canvasEmpty: $('sceneCanvasEmpty'),
  previewTitle: $('scenePreviewTitle'),
  play: $('scenePlayBtn'),
  previewAudioStatus: $('scenePreviewAudioStatus'),
  stop: $('sceneStopBtn'),
  scrubber: $('sceneScrubber'),
  current: $('sceneCurrentTime'),
  total: $('sceneTotalTime'),
  inspectorEmpty: $('sceneInspectorEmpty'),
  inspectorFields: $('sceneInspectorFields'),
  kind: $('sceneKindInput'),
  duration: $('sceneDurationInput'),
  title: $('sceneTitleInput'),
  subtitle: $('sceneSubtitleInput'),
  voiceText: $('sceneVoiceTextInput'),
  voiceSpeaker: $('sceneVoiceSpeakerInput'),
  femaleVoice: $('sceneFemaleVoiceInput'),
  maleVoice: $('sceneMaleVoiceInput'),
  regenNarration: $('regenerateNarrationBtn'),
  testTts: $('testTtsBtn'),
  ttsSamplePlayer: $('ttsSamplePlayer'),
  ttsNarrationPlayer: $('ttsNarrationPlayer'),
  ttsNarrationStatus: $('ttsNarrationStatus'),
  captions: $('sceneCaptionsInput'),
  transition: $('sceneTransitionInput'),
  kicker: $('sceneKickerInput'),
  accent: $('sceneAccentInput'),
  assetInput: $('sceneAssetInput'),
  assetLabel: $('sceneAssetLabel'),
  imageControls: $('sceneImageControls'),
  threeControls: $('scene3dControls'),
  preset: $('scenePresetInput'),
  visualStyle: $('visualStyleInput'),
  outputMode: $('exportModeInput'),
  narrationInput: $('narrationInput'),
  musicInput: $('musicInput'),
  narrationLabel: $('narrationFileLabel'),
  musicLabel: $('musicFileLabel'),
  musicVolume: $('musicVolumeInput'),
  musicVolumeLabel: $('musicVolumeLabel'),
  status: $('sceneProjectStatus'),
  detail: $('sceneExportDetail'),
  deleteScene: $('deleteSceneBtn'),
  export: $('sceneExportBtn'),
  progress: $('sceneExportProgress'),
  progressLabel: $('sceneProgressLabel'),
  progressPercent: $('sceneProgressPercent'),
  progressBar: $('sceneProgressBar'),
  versionComparison: $('versionComparison'),
  versionCards: $('versionCards'),
  selectedVersionLabel: $('selectedVersionLabel'),
  downloadChosenVersion: $('downloadChosenVersion')
};
const ctx = ui.canvas.getContext('2d', { alpha: false });

function safeText(value) {
  return String(value || '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}
function formatClock(value) {
  const seconds = Math.max(0, Math.floor(Number(value) || 0));
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}
function hasNarrationText() {
  return Boolean(state.project?.scenes?.some((scene) => String(scene.voiceText || '').trim()));
}
function hasReadyNarration() {
  return Boolean(state.audioUrls.narration && state.audioFiles.narration);
}
function refreshPreviewPlaybackControl() {
  const hasScenes = Boolean(state.project?.scenes.length);
  const needsNarration = hasNarrationText();
  const ready = hasReadyNarration();
  const waiting = needsNarration && !ready;
  ui.play.disabled = !hasScenes || state.audioGenerating || waiting;
  if (!state.playing) {
    if (state.audioGenerating) ui.play.textContent = 'Preparando voz…';
    else if (waiting) ui.play.textContent = 'Voz pendiente';
    else ui.play.textContent = needsNarration ? '▶ Reproducir con sonido' : '▶ Reproducir vista previa';
  }
  if (ui.previewAudioStatus && !state.playing) {
    if (!hasScenes) ui.previewAudioStatus.textContent = 'La vista previa aparecerá al cargar el proyecto.';
    else if (state.audioGenerating) ui.previewAudioStatus.textContent = 'Preparando Kokoro… la vista previa se habilita cuando la narración esté lista.';
    else if (waiting) ui.previewAudioStatus.textContent = /^ERROR TTS/.test(ui.narrationLabel?.textContent || '')
      ? 'No se pudo generar la voz. Corregí el error y reintentá el TTS.'
      : 'La narración todavía no está lista. No se reproducirá una vista previa silenciosa.';
    else if (ready) ui.previewAudioStatus.textContent = 'Kokoro listo · voz Dora y subtítulos sincronizados.';
    else ui.previewAudioStatus.textContent = 'Vista previa visual · este proyecto no tiene narración.';
  }
}
function totalDuration() {
  return (state.project?.scenes || []).reduce((sum, scene) => sum + Number(scene.duration || 0), 0);
}
function selectedScene() {
  return state.project?.scenes.find((scene) => scene.id === state.selectedId) || null;
}
function createId() {
  return 'scene-' + Math.random().toString(36).slice(2, 9) + '-' + Date.now().toString(36);
}
function revokeAssets() {
  pausePreviewAudio();
  for (const audio of Object.values(state.previewAudio)) {
    if (audio) { audio.pause(); audio.removeAttribute('src'); }
  }
  state.previewAudio = { narration: null, music: null };
  for (const url of state.urls) URL.revokeObjectURL(url);
  state.urls = [];
  state.images.clear();
  state.videos.clear();
  state.assetBlobs.clear();
  state.audioUrls = { narration: '', music: '' };
  state.audioFiles = { narration: null, music: null };
  if (ui.ttsNarrationPlayer) { ui.ttsNarrationPlayer.pause(); ui.ttsNarrationPlayer.removeAttribute('src'); ui.ttsNarrationPlayer.classList.add('hidden'); }
  if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'La voz completa aparecerá acá cuando termine la generación.';
  state.audioGenerating = false;
  state.threeWorld = null;
}
function mimeForPath(path) {
  const extension = String(path || '').split('.').pop().toLowerCase();
  const types = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', m4v: 'video/mp4', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', opus: 'audio/opus' };
  return types[extension] || 'application/octet-stream';
}
function makeUrl(blob) {
  const url = URL.createObjectURL(blob);
  state.urls.push(url);
  return url;
}
function assetType(path, blob) {
  const name = String(path || blob?.type || '').toLowerCase();
  if (name.match(/\.(mp4|webm|mov|m4v)$/) || String(blob?.type || '').startsWith('video/')) return 'video';
  return 'image';
}
async function addAsset(path, blob) {
  if (!blob) return;
  state.assetBlobs.set(path, blob);
  const url = makeUrl(blob);
  if (assetType(path, blob) === 'video') {
    const video = document.createElement('video');
    video.src = url;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    await new Promise((resolve) => {
      video.onloadeddata = resolve;
      video.onerror = resolve;
      setTimeout(resolve, 5000);
    });
    state.videos.set(path, video);
  } else {
    const image = new Image();
    image.src = url;
    await new Promise((resolve) => {
      image.onload = resolve;
      image.onerror = resolve;
      setTimeout(resolve, 5000);
    });
    state.images.set(path, image);
  }
}
function normalizeProject(input) {
  const source = input && typeof input === 'object' ? input : {};
  const scenes = Array.isArray(source.scenes) ? source.scenes.slice(0, 150) : [];
  const cleanScenes = scenes.map((scene, index) => ({
    id: String(scene.id || createId()),
    kind: ['image', 'title', 'graphic', 'three'].includes(scene.kind) ? scene.kind : 'image',
    duration: Math.max(1, Math.min(90, Number(scene.duration) || 5)),
    title: String(scene.title || ('Escena ' + (index + 1))).slice(0, 100),
    voiceText: String(scene.voiceText || '').slice(0, 1800),
    voiceSpeaker: scene.voiceSpeaker === 'male' ? 'male' : 'female',
    femaleVoiceId: KOKORO_VOICE_CATALOG.some((voice) => voice.locale === 'Español' && voice.id === scene.femaleVoiceId) ? scene.femaleVoiceId : 'ef_dora',
    maleVoiceId: KOKORO_VOICE_CATALOG.some((voice) => voice.locale === 'Español' && voice.id === scene.maleVoiceId) ? scene.maleVoiceId : 'em_alex',
    subtitle: String(scene.subtitle || '').slice(0, 220),
    highlight: String(scene.highlight || '').slice(0, 60),
    kicker: String(scene.kicker || '').slice(0, 50),
    asset: String(scene.asset || ''),
    sourceStart: Math.max(0, Number(scene.sourceStart) || 0),
    preset: ['voxel-world', 'floating-cubes', 'abstract-orbit', 'prototype-desk', 'influence-archive', 'first-person', 'release-sunset', 'calendar', 'desktop-computer', 'dwarf-fortress', 'rollercoaster', 'dungeon-keeper', 'infiniminer', 'hook-world', 'dev-workbench', 'prototype-blocks', 'block-break', 'mining-cave', 'world-growth', 'crafting-workshop', 'survival-night', 'community-build', 'mojang-studio', 'release-gate', 'creative-finale', 'popcorn-hook', 'popcorn-inside', 'popcorn-pressure', 'popcorn-burst', 'popcorn-finale', 'isle-practice'].includes(scene.preset) ? scene.preset : 'voxel-world',
    isleBeat: ['overview', 'hero-walk', 'archer-reveal', 'archer-shot', 'hero-dodge', 'hero-counter', 'final'].includes(scene.isleBeat) ? scene.isleBeat : 'overview',
    background: /^#[0-9a-f]{6}$/i.test(scene.background || '') ? scene.background : '#111827',
    accent: /^#[0-9a-f]{6}$/i.test(scene.accent || '') ? scene.accent : '#a78bfa',
    motion: String(scene.motion || 'slow-zoom'),
    transition: scene.transition === 'fade' ? 'fade' : 'cut',
    captions: Array.isArray(scene.captions) ? scene.captions.slice(0, 100).map((cue) => ({
      start: Math.max(0, Number(cue.start) || 0),
      end: Math.max(0, Number(cue.end) || 0),
      text: String(cue.text || '').slice(0, 220)
    })).filter((cue) => cue.end > cue.start && cue.text.trim()) : [],
    credit: String(scene.credit || '').slice(0, 300),
    sourceUrl: String(scene.sourceUrl || '').slice(0, 1000),
    license: String(scene.license || '').slice(0, 200)
  }));
  return {
    schema: 'isle-survivors-studio-project',
    version: 1,
    title: String(source.title || 'Proyecto sin título').slice(0, 100),
    format: 'vertical-9:16',
    fps: 30,
    visualStyle: source.visualStyle === 'cinematic' ? 'cinematic' : 'pixel-8bit',
    scenes: cleanScenes,
    audio: {
      narration: String(source.audio?.narration || ''),
      music: String(source.audio?.music || ''),
      musicVolume: Math.max(0, Math.min(0.5, Number(source.audio?.musicVolume ?? 0.30)))
    }
  };
}
function defaultProject() {
  return normalizeProject({
    title: 'Nuevo proyecto',
    scenes: [
      { kind: 'title', duration: 4, kicker: 'TOPFRAME STUDIO', title: 'Una historia que merece ser contada', subtitle: 'Abrí el inspector para editar esta escena.', background: '#12182a', accent: '#a78bfa' },
      { kind: 'three', preset: 'voxel-world', duration: 6, kicker: 'RECREACIÓN 3D', title: 'Un mundo hecho de bloques', subtitle: 'Escena 3D original renderizada con Three.js.', background: '#101b2b', accent: '#70d7c4' },
      { kind: 'graphic', duration: 5, kicker: 'DATO CLAVE', title: 'Una idea. Infinitas posibilidades.', subtitle: 'Los datos y las frases importantes también pueden convertirse en escenas visuales.', background: '#171529', accent: '#f3b86b' }
    ]
  });
}
function templateJSON() {
  return {
    schema: 'isle-survivors-studio-project',
    version: 1,
    title: 'Título del video',
    format: 'vertical-9:16',
    fps: 30,
    scenes: [
      { id: 'scene-01', kind: 'title', duration: 4, kicker: 'DOCUMENTAL · 2009', title: 'El nacimiento de Minecraft', subtitle: 'Una idea pequeña que terminó cambiando los videojuegos.', background: '#101827', accent: '#a78bfa' },
      { id: 'scene-02', kind: 'image', duration: 6, asset: 'assets/minecraft-alpha.jpg', kicker: 'LOS PRIMEROS PASOS', title: 'Todo empezó con un prototipo', subtitle: 'Captura histórica o imagen de archivo con contexto y procedencia.', accent: '#70d7c4' },
      { id: 'scene-03', kind: 'three', preset: 'voxel-world', duration: 7, kicker: 'RECREACIÓN 3D', title: 'Un mundo construido bloque a bloque', subtitle: 'Recreación 3D original; no reemplaza material histórico real.', accent: '#f0c36a' },
      { id: 'scene-04', kind: 'graphic', duration: 5, kicker: 'LA IDEA CENTRAL', title: 'Explorar · Construir · Crear', subtitle: 'Una escena gráfica para destacar el concepto principal.', accent: '#a78bfa' }
    ],
    audio: { narration: 'audio/narration.mp3', music: 'audio/music.mp3', musicVolume: 0.16 }
  };
}
function downloadTemplate() {
  const blob = new Blob([JSON.stringify(templateJSON(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'isle-survivors-studio-project-template.json';
  link.click();
  URL.revokeObjectURL(url);
}
function status(message, detail) {
  ui.status.textContent = message;
  if (detail) ui.detail.textContent = detail;
}
function updateProgress(label, percent) {
  ui.progress.classList.remove('hidden');
  ui.progressBar.classList.remove('indeterminate');
  ui.progressLabel.textContent = label;
  ui.progressPercent.textContent = Math.round(percent) + '%';
  ui.progressBar.style.width = Math.max(0, Math.min(100, percent)) + '%';
}
async function loadProjectFile(file) {
  if (!file) return;
  stopPreview();
  ui.export.disabled = true;
  status('Cargando proyecto…', 'Leyendo escenas y recursos locales.');
  try {
    revokeAssets();
    let manifest;
    if (/\.zip$/i.test(file.name) || file.type.includes('zip')) {
      if (!JSZip) JSZip = (await import('jszip')).default;
    const zip = await JSZip.loadAsync(file);
      const candidates = zip.file(/(^|\/)(project|manifest)\.json$/i).sort((a, b) => a.name.length - b.name.length);
      if (!candidates.length) throw new Error('El ZIP no contiene project.json ni manifest.json.');
      const manifestEntry = candidates[0];
      const base = manifestEntry.name.slice(0, manifestEntry.name.lastIndexOf('/') + 1);
      manifest = JSON.parse(await manifestEntry.async('string'));
      const project = normalizeProject(manifest);
      for (const scene of project.scenes) {
        if (!scene.asset) continue;
        const entry = zip.file(base + scene.asset) || zip.file(scene.asset);
        if (entry) await addAsset(scene.asset, new Blob([await entry.async('uint8array')], { type: mimeForPath(scene.asset) }));
      }
      for (const key of ['narration', 'music']) {
        const path = project.audio[key];
        if (!path) continue;
        const entry = zip.file(base + path) || zip.file(path);
        if (entry) {
          const blob = new Blob([await entry.async('uint8array')], { type: mimeForPath(path) });
          state.audioUrls[key] = makeUrl(blob);
          state.audioFiles[key] = blob;
        }
      }
      state.project = project;
    } else {
      manifest = JSON.parse(await file.text());
      state.project = normalizeProject(manifest);
      state.selectedOutputStyle = state.project.visualStyle;
      if (ui.visualStyle) ui.visualStyle.value = state.project.visualStyle;
      updateExportButtonLabel();
      // JSON projects may reference public HTTPS media URLs. Load them automatically.
      for (const scene of state.project.scenes) {
        if (!scene.asset || !/^https:\/\//i.test(scene.asset)) continue;
        const response = await fetch(scene.asset);
        if (!response.ok) throw new Error('No se pudo descargar el recurso de la escena: ' + scene.title);
        await addAsset(scene.asset, await response.blob());
      }
      for (const key of ['narration', 'music']) {
        const mediaUrl = state.project.audio[key];
        if (!mediaUrl || !/^https:\/\//i.test(mediaUrl)) continue;
        const response = await fetch(mediaUrl);
        if (!response.ok) throw new Error('No se pudo descargar la pista de ' + key + '.');
        const blob = await response.blob();
        state.audioUrls[key] = makeUrl(blob);
        state.audioFiles[key] = blob;
      }
    }
    if (!state.project.scenes.length) throw new Error('El proyecto no contiene escenas.');
    if (ui.visualStyle) ui.visualStyle.value = state.project.visualStyle;
    updateExportButtonLabel();
    if (state.project.scenes.some((scene) => scene.kind === 'three')) await prepareThree();
    state.selectedId = state.project.scenes[0].id;
    ui.canvasEmpty.classList.add('hidden');
    ui.export.disabled = false;
    renderAll();
    status(state.project.title, state.project.scenes.length + ' escenas listas · paquete local');
    ui.detail.textContent = 'MP4 vertical · 1080 × 1920 · 30 FPS';
    ui.narrationLabel.textContent = state.audioFiles.narration ? 'Narración lista' : 'Sin pista de voz';
    ui.musicLabel.textContent = state.audioFiles.music ? 'Música lista' : 'Sin pista musical';
    ui.musicVolume.value = String(state.project.audio.musicVolume);
    ui.musicVolumeLabel.textContent = Math.round(state.project.audio.musicVolume * 100) + '%';
    if (file.name.endsWith('.json')) {
      status(state.project.title, 'JSON cargado · agregá medios desde el inspector o importá un ZIP con assets.');
    }
  } catch (error) {
    console.error(error);
    state.project = null;
    state.selectedId = null;
    ui.canvasEmpty.classList.remove('hidden');
    renderAll();
    status('No se pudo abrir el proyecto', error.message || 'Archivo no válido.');
    alert('No se pudo importar el proyecto: ' + (error.message || 'archivo no válido'));
  } finally {
    ui.input.value = '';
  }
}
function sceneStart(index) {
  return state.project.scenes.slice(0, index).reduce((sum, scene) => sum + scene.duration, 0);
}
function currentSceneAt(time) {
  let cursor = 0;
  for (let i = 0; i < state.project.scenes.length; i++) {
    const scene = state.project.scenes[i];
    if (time < cursor + scene.duration || i === state.project.scenes.length - 1) {
      return { scene, index: i, local: Math.max(0, Math.min(scene.duration, time - cursor)), start: cursor };
    }
    cursor += scene.duration;
  }
  return { scene: state.project.scenes[0], index: 0, local: 0, start: 0 };
}
function drawCover(image, time, scene) {
  const iw = image.videoWidth || image.naturalWidth || image.width;
  const ih = image.videoHeight || image.naturalHeight || image.height;
  if (!iw || !ih) return;
  const base = Math.max(W / iw, H / ih);
  const duration = Math.max(1, scene.duration);
  const progress = Math.min(1, time / duration);
  const zoom = scene.motion === 'static' ? 1 : 1.02 + progress * 0.055;
  const width = iw * base * zoom;
  const height = ih * base * zoom;
  const direction = scene.motion === 'pan-left' ? -1 : 1;
  const offsetX = (W - width) / 2 + (progress - 0.5) * 35 * direction;
  const offsetY = (H - height) / 2 + Math.sin(progress * Math.PI) * 12;
  ctx.drawImage(image, offsetX, offsetY, width, height);
}
function gradientOverlay(accent, heavy) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(3,6,14,' + (heavy ? '.36' : '.08') + ')');
  grad.addColorStop(.38, 'rgba(3,6,14,.08)');
  grad.addColorStop(.68, 'rgba(3,6,14,.48)');
  grad.addColorStop(1, 'rgba(3,6,14,.92)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = accent || '#a78bfa';
  ctx.globalAlpha = .12;
  ctx.fillRect(0, 0, 9, H);
  ctx.globalAlpha = 1;
}
function wrapLines(text, maxWidth, font) {
  ctx.font = font;
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function drawText(scene, localTime) {
  const text = String(scene.title || scene.voiceText || '').trim();
  if (!text) return;
  const fadeIn = Math.min(1, localTime / .35);
  const fadeOut = Math.min(1, Math.max(0, (scene.duration - localTime) / .3));
  const alpha = Math.max(.2, Math.min(1, fadeIn, fadeOut));
  const maxWidth = W - 160;
  const fontSize = text.length > 54 ? 88 : text.length > 38 ? 98 : 112;
  const font = '800 ' + fontSize + 'px Arial, sans-serif';
  const lines = wrapLines(text, maxWidth, font).slice(0, 4);
  const lineHeight = Math.round(fontSize * 1.12);
  const totalHeight = lines.length * lineHeight;
  const firstY = Math.round(H * .43 - totalHeight / 2 + lineHeight * .78);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0,0,0,.72)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 5;
  lines.forEach((line, index) => ctx.fillText(line, W / 2, firstY + index * lineHeight, maxWidth));
  ctx.restore();
}
function drawPixelArtScene(scene, localTime) {
  // 360×640 logical resolution gives a crisp 3× upscale to 1080×1920.
  // This is drawn natively in 2D, not sampled from the 3D renderer.
  const pixelWidth = 360;
  const pixelHeight = 640;
  if (!state.pixelCanvas) {
    state.pixelCanvas = document.createElement('canvas');
    state.pixelCanvas.width = pixelWidth;
    state.pixelCanvas.height = pixelHeight;
    state.pixelContext = state.pixelCanvas.getContext('2d');
  }
  const pc = state.pixelContext;
  pc.setTransform(1, 0, 0, 1, 0, 0);
  pc.imageSmoothingEnabled = false;
  pc.clearRect(0, 0, pixelWidth, pixelHeight);
  const duration = Math.max(.1, Number(scene.duration) || 6);
  const progress = Math.max(0, Math.min(1, localTime / duration));
  const ease = progress * progress * (3 - 2 * progress);
  const motion = scene.motion || 'dolly-in';
  let zoom = 1.015, driftX = 0, driftY = 0;
  if (motion === 'dolly-in') zoom = 1.015 + ease * .13;
  else if (motion === 'crane-reveal') { zoom = 1.14 - ease * .12; driftY = 8 - ease * 16; }
  else if (motion === 'orbit' || motion === 'orbit-fast' || motion === 'sweep') {
    const turns = motion === 'orbit-fast' ? 2.2 : motion === 'sweep' ? 1.1 : .85;
    driftX = Math.sin(progress * Math.PI * turns) * (motion === 'orbit-fast' ? 8 : 5);
    driftY = Math.cos(progress * Math.PI * turns) * 3;
    zoom = 1.045 + Math.sin(progress * Math.PI) * .035;
  } else if (motion === 'fly-through') { zoom = 1.02 + ease * .16; driftX = Math.sin(progress * Math.PI) * 5; }
  else if (motion === 'tracking') { zoom = 1.08; driftX = -13 + progress * 26; driftY = Math.sin(progress * Math.PI * 2) * 3; }
  else if (motion === 'crane-up') { zoom = 1.12 - ease * .1; driftY = 10 - progress * 20; driftX = Math.sin(progress * Math.PI) * 4; }
  else if (motion === 'pullback') zoom = 1.16 - ease * .13;
  else if (motion === 'pan-left') { zoom = 1.07; driftX = 10 - progress * 20; }
  // Artwork is authored on a 180×320 design grid, then scaled 2× into the 360×640 pixel buffer.
  pc.save();
  // Draw the source artwork at an integer 2× scale; the camera moves by cropping
  // this buffer with nearest-neighbour sampling, so pixels never blur or shimmer.
  pc.scale(2, 2);
  const rect = (x, y, w, h, color) => {
    pc.fillStyle = color;
    pc.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  };
  const line = (x1, y1, x2, y2, color, width = 1) => {
    pc.strokeStyle = color; pc.lineWidth = width;
    pc.beginPath(); pc.moveTo(Math.round(x1) + .5, Math.round(y1) + .5); pc.lineTo(Math.round(x2) + .5, Math.round(y2) + .5); pc.stroke();
  };
  const text = (value, x, y, size, color, align = 'left') => {
    pc.font = 'bold ' + size + 'px monospace'; pc.textAlign = align; pc.textBaseline = 'top';
    pc.fillStyle = '#11152b'; pc.fillText(String(value), x + 1, y + 1);
    pc.fillStyle = color; pc.fillText(String(value), x, y);
  };
  const pulse = Math.sin(localTime * 7);
  const scroll = Math.round(progress * 22);
  const preset = scene.preset || 'voxel-world';
  const accent = scene.accent || '#ffd447';
  const isNight = preset === 'survival-night';
  const isCave = preset === 'mining-cave';
  const isPopcorn = preset.startsWith('popcorn-');
  const isRoom = ['dev-workbench', 'mojang-studio', 'prototype-desk', 'desktop-computer'].includes(preset);
  const sky = isNight ? '#101a45' : isCave ? '#171936' : isRoom ? '#30264b' : '#55baf0';
  rect(0, 0, 180, 320, sky);

  const cloud = (x, y, factor = 1) => {
    const cx = ((x + localTime * 3 * factor) % 230 + 230) % 230 - 28;
    rect(cx, y + 5, 30, 8, '#e9f4fa');
    rect(cx + 7, y, 15, 8, '#ffffff');
    rect(cx + 22, y + 3, 13, 8, '#e9f4fa');
    rect(cx + 4, y + 13, 27, 3, '#b4d9ee');
  };
  const star = (x, y, size = 2) => {
    rect(x, y, size, size, '#fff2b2');
    if (size > 2) rect(x + size, y + 1, 1, 1, '#ffffff');
  };
  const tree = (x, y, size = 1, leaves = '#2e9b55') => {
    const s = size;
    rect(x + 9*s, y + 18*s, 7*s, 23*s, '#87502f');
    rect(x + 2*s, y + 8*s, 21*s, 17*s, '#1b6e48');
    rect(x + 6*s, y + 1*s, 17*s, 16*s, leaves);
    rect(x + 11*s, y - 3*s, 9*s, 10*s, '#4bc66a');
    rect(x + 4*s, y + 18*s, 5*s, 5*s, '#3ab65d');
    rect(x + 20*s, y + 12*s, 5*s, 6*s, '#23824c');
  };
  const avatar = (x, y, scale = 1, shirt = '#ed713d', pants = '#334b8b', frame = 0, hair = '#55352b', skin = '#f0bd91', action = 'walk') => {
    const s = scale;
    const phase = frame * Math.PI * 2;
    const locomotion = action === 'idle' || action === 'craft' || action === 'build' ? .08 : (action === 'run' ? 1.45 : 1);
    const stride = Math.sin(phase * 1.15) * locomotion;
    const stride2 = Math.sin(phase * 1.15 + Math.PI) * locomotion;
    const armSwing = Math.sin(phase * 1.15 + Math.PI / 2);
    const bob = action === 'idle' || action === 'craft' || action === 'build'
      ? Math.sin(phase * .5) * .7
      : Math.abs(Math.sin(phase * 1.15)) * (action === 'run' ? 2.2 : 1.2);
    const blink = Math.sin(frame * 1.71) > .985;
    // Ground shadow, layered outline and two independently animated legs.
    rect(x + 1*s, y + 46*s, 34*s, 5*s, '#18213a');
    rect(x + 6*s, y + 4*s + bob, 24*s, 42*s, '#151a2d');
    rect(x + 9*s, y + 3*s + bob, 18*s, 14*s, skin);
    rect(x + 8*s, y + bob, 20*s, 8*s, hair);
    rect(x + 7*s, y + 5*s + bob, 5*s, 10*s, hair);
    rect(x + 24*s, y + 4*s + bob, 5*s, 7*s, hair);
    // Hair highlights and face shading.
    rect(x + 12*s, y + 1*s + bob, 9*s, 3*s, '#77503d');
    rect(x + 11*s, y + 14*s + bob, 14*s, 2*s, '#ce9778');
    rect(x + 13*s, y + 8*s + bob, 2*s, blink ? 1*s : 3*s, '#20243b');
    rect(x + 22*s, y + 8*s + bob, 2*s, blink ? 1*s : 3*s, '#20243b');
    rect(x + 17*s, y + 12*s + bob, 4*s, 1*s, '#9a514c');
    // Neck, compact backpack and shoulder strap to give the sprite a readable silhouette.
    rect(x + 5*s, y + 20*s + bob, 6*s, 14*s, '#493e4d');
    rect(x + 4*s, y + 22*s + bob, 4*s, 8*s, '#9d7653');
    rect(x + 15*s, y + 15*s + bob, 7*s, 5*s, skin);
    rect(x + 8*s, y + 18*s + bob, 22*s, 18*s, '#18233c');
    rect(x + 10*s, y + 18*s + bob, 18*s, 16*s, shirt);
    rect(x + 10*s, y + 19*s + bob, 5*s, 12*s, '#ffffff22');
    rect(x + 18*s, y + 20*s + bob, 3*s, 11*s, '#ffffff18');
    rect(x + 11*s, y + 18*s + bob, 6*s, 3*s, '#fff0c6');
    rect(x + 9*s, y + 33*s + bob, 20*s, 3*s, '#5a3a31');
    rect(x + 17*s, y + 33*s + bob, 4*s, 3*s, '#e6bd63');
    rect(x + 12*s, y + 23*s + bob, 3*s, 5*s, 'rgba(255,244,199,.22)');
    rect(x + 22*s, y + 23*s + bob, 3*s, 5*s, 'rgba(18,26,48,.22)');
    rect(x + 24*s, y + 29*s + bob, 3*s, 3*s, '#f2cd78');
    // Arm swing, forearms, gloves/sleeves and highlights.
    const actionLift = action === 'celebrate' ? -13 : action === 'mine' ? -5 + Math.round(Math.sin(phase*2)*7) : (action === 'craft' || action === 'build') ? -3 : 0;
    const leftArmY = Math.round(armSwing * (action === 'walk' || action === 'run' ? 2.5 : 1.2)) + actionLift;
    const rightArmY = action === 'celebrate' ? -13 : action === 'mine' ? -8 - Math.round(Math.sin(phase*2)*7) : (action === 'craft' || action === 'build') ? -3 : -leftArmY;
    const armTop = action === 'celebrate' ? 11 : 20;
    const handTop = action === 'celebrate' ? 7 : 29;
    const armLength = action === 'celebrate' ? 13 : 12;
    const leftHandX = action === 'craft' || action === 'build' ? 8 : 3;
    const rightHandX = action === 'craft' || action === 'build' ? 25 : 29;
    rect(x + 4*s, y + armTop*s + bob + leftArmY*s, 5*s, armLength*s, shirt);
    rect(x + leftHandX*s, y + handTop*s + bob + leftArmY*s, 6*s, 8*s, skin);
    rect(x + 29*s, y + armTop*s + bob + rightArmY*s, 5*s, armLength*s, shirt);
    rect(x + rightHandX*s, y + handTop*s + bob + rightArmY*s, 6*s, 8*s, skin);
    rect(x + 5*s, y + 22*s + bob + leftArmY*s, 2*s, 6*s, '#ffffff44');
    rect(x + 30*s, y + 22*s + bob + rightArmY*s, 2*s, 6*s, '#ffffff44');
    // Articulated legs with separate foot positions for a readable walk/run cycle.
    const legLiftA = Math.max(0, stride) * 5*s, legLiftB = Math.max(0, stride2) * 5*s;
    const legOffsetA = stride * 2.4*s, legOffsetB = stride2 * 2.4*s;
    rect(x + 10*s + legOffsetA, y + 35*s + bob + legLiftA, 8*s, 10*s - legLiftA, pants);
    rect(x + 20*s + legOffsetB, y + 35*s + bob + legLiftB, 8*s, 10*s - legLiftB, pants);
    rect(x + 9*s + legOffsetA, y + 43*s + bob, 11*s, 4*s, '#262b42');
    rect(x + 19*s + legOffsetB, y + 43*s + bob, 12*s, 4*s, '#262b42');
    rect(x + 11*s + legOffsetA, y + 43*s + bob, 5*s, 1*s, '#8792a8');
    rect(x + 21*s + legOffsetB, y + 43*s + bob, 5*s, 1*s, '#8792a8');
    // Boot toe caps and tiny metallic lace glints.
    rect(x + 9*s + legOffsetA, y + 45*s + bob, 8*s, 2*s, '#3b354b');
    rect(x + 20*s + legOffsetB, y + 45*s + bob, 8*s, 2*s, '#3b354b');
    rect(x + 13*s + legOffsetA, y + 40*s + bob, 2*s, 1*s, '#d7dce8');
    rect(x + 23*s + legOffsetB, y + 40*s + bob, 2*s, 1*s, '#d7dce8');
  };
  const mountain = (x, baseY, width, height, color, topColor) => {
    // Stepped silhouettes with a second shadow plane and scattered rock highlights.
    for (let row = 0; row < height; row += 6) {
      const inset = Math.round(row / 6) * 4;
      const span = Math.max(0, width - inset*2);
      rect(x + inset, baseY - height + row, span, 7, row < 15 ? topColor : color);
      if (row > 18 && span > 24) {
        rect(x + inset + 5, baseY - height + row + 2, Math.max(1, span*.28), 2, 'rgba(12,28,54,.16)');
      }
    }
    for (let i=0;i<Math.floor(width/13);i++) {
      const px=x+8+i*13, py=baseY-height+Math.abs(Math.sin(i*1.7))*height*.42+12;
      rect(px,py,4,2,'rgba(236,246,232,.28)');
      rect(px+4,py+2,3,2,'rgba(18,40,64,.2)');
    }
    rect(x+Math.round(width*.45),baseY-height+6,Math.max(2,Math.round(width*.1)),3,'rgba(255,255,255,.18)');
  };
  const ground = (top = 228, grass = '#55c64c', dirt = '#92532f') => {
    rect(0, top, 180, 92, dirt);
    rect(0, top, 180, 8, grass);
    rect(0, top+8, 180, 2, 'rgba(16,50,43,.25)');
    for (let x = -((scroll%18)); x < 180; x += 18) {
      rect(x, top + 15, 9, 8, '#a96b3d');
      rect(x + 9, top + 31, 8, 8, '#70422f');
      rect(x + 2, top + 54, 11, 7, '#a96b3d');
      rect(x + 12, top - 5, 3, 5, '#a4e45a');
      rect(x+4,top+11,2,2,'rgba(255,238,175,.2)');
      rect(x+13,top+45,3,2,'rgba(255,220,160,.16)');
    }
    for(let i=0;i<12;i++) {
      const x=(i*31-scroll*2+180)%180;
      const sway=Math.round(Math.sin(localTime*4+i)*2);
      rect(x,top-4,2,4+sway,grass);
      rect(x+2,top-2,2,3,grass);
    }
  };
  const caveRock = (x,y,w,h,color='#33345b') => {
    rect(x,y,w,h,color);
    rect(x+4,y+4,Math.max(2,w-12),4,'#55517a');
    rect(x+7,y+h-8,Math.max(2,w-18),4,'#222746');
  };
  const pickaxe = (x,y,tilt=0) => {
    pc.save(); pc.translate(x,y); pc.rotate(tilt);
    rect(-2,-2,4,27,'#8e5936'); rect(-12,-5,25,5,'#c4d7e4');
    rect(-12,-9,7,5,'#dcecf4'); rect(7,-9,7,5,'#9cc4d6');
    pc.restore();
  };
  const block = (x,y,size,color,highlight) => {
    rect(x,y,size,size,color);
    rect(x,y,size,3,highlight || '#ffffff');
    rect(x,y,3,size,'rgba(255,255,255,.26)');
    rect(x+size-3,y+3,3,size-3,'rgba(0,0,0,.24)');
  };
  const pixelKernel = (x,y,s=1) => {
    rect(x+5*s,y,18*s,4*s,'#d88e27');rect(x+2*s,y+4*s,24*s,15*s,'#f2b93d');
    rect(x,y+8*s,28*s,10*s,'#f8ca58');rect(x+4*s,y+19*s,20*s,4*s,'#cf8424');
    rect(x+8*s,y+4*s,10*s,3*s,'#ffe58a');rect(x+24*s,y+8*s,4*s,7*s,'#b96c23');
  };
  const pixelFlake = (x,y,s=1) => {
    rect(x+7*s,y,10*s,6*s,'#fff9e9');rect(x,y+6*s,12*s,10*s,'#fffdf3');
    rect(x+12*s,y+5*s,13*s,12*s,'#f6ecd8');rect(x+5*s,y+14*s,16*s,10*s,'#fff8e8');
    rect(x+20*s,y+10*s,8*s,8*s,'#fffdf6');rect(x+10*s,y+3*s,5*s,3*s,'#ffffff');
    rect(x+3*s,y+9*s,4*s,3*s,'#e9d8b8');
  };


  if (preset === 'popcorn-hook') {
    addKitchenSet(false);
    addWoodBoard(0,.50,.0);
    addCuttingBoardKernels();
    const hero=addPopKernel(0,1.25,.05,.82,{type:'shake'});
    hero.rotation.set(-.08,.1,.14);
    addPopcornFlake(.04,1.78,-.02,.72,{type:'emerge',delay:2.12,duration:.62});
    for(let i=0;i<6;i++){
      const a=i*2.399,r=.48+(i%3)*.16;
      addPopcornFlake(Math.cos(a)*r,1.62+Math.sin(a)*.34,Math.sin(a)*.48,.29+(i%2)*.055,
        {type:'fly',delay:2.26+(i%4)*.07,duration:.76,dx:Math.cos(a)*.42,dy:.20+(i%3)*.08,dz:Math.sin(a)*.36,spin:(i%2?1:-1)*1.2});
    }
    cameraBase.x=.55;cameraBase.y=4.55;cameraBase.z=13.6;
    cameraTarget.x=0;cameraTarget.y=1.45;cameraTarget.z=0;
  } else if (preset === 'popcorn-inside') {
    rect(0,0,180,320,'#17284d');rect(10,100,160,145,'#244a79');
    rect(36,126,108,74,'#b97628');rect(44,119,92,10,'#f6c34e');
    rect(34,137,12,48,'#d68c2c');rect(134,137,12,48,'#d68c2c');
    rect(48,139,84,46,'#fff0cd');rect(58,146,64,32,'#f7e3b8');
    rect(66,147,46,29,'#2dc8ed');rect(72,153,34,18,'#7beaff');
    for(let i=0;i<8;i++){const x=58+(i*17)%65,y=144+(i*11)%32+Math.sin(localTime*4+i)*2;rect(x,y,5,7,'#b6f6ff');rect(x+1,y-2,3,2,'#fff');}
    for(let i=0;i<8;i++)rect(24+i*18,220+Math.sin(localTime*3+i)*4,5,5,'#5ce0f1');
    text('AGUA',90,92,9,'#9ff2ff','center');
  } else if (preset === 'popcorn-pressure') {
    rect(0,0,180,320,'#182344');
    rect(39,130,102,100,'rgba(105,220,241,.18)');rect(35,130,7,98,'#a9d6e5');
    rect(138,130,7,98,'#a9d6e5');rect(42,224,96,9,'#b4cedc');rect(31,125,118,8,'#e4edf2');
    rect(62,151,56,48,'#e69f34');pixelKernel(74+Math.sin(localTime*25)*2,162,1.35);
    for(let i=0;i<7;i++){const x=72+i*6,y=142-((localTime*23+i*13)%32);rect(x,y,4,7,'#91ecff');rect(x+1,y-3,2,3,'#f5ffff');}
    for(let i=0;i<4;i++){const h=11+Math.sin(localTime*16+i)*4;rect(43+i*27,244-h,8,h,'#ff633b');rect(45+i*27,240-h,4,5,'#ffe06b');}
    for(let i=0;i<4;i++){const y=150+i*15,x=57-Math.round(localTime*7)%13;rect(x,y,12,3,'#4ce1f3');rect(x-4,y-3,4,3,'#4ce1f3');}
    text('PRESIÓN ↑',90,92,9,'#ffd77a','center');
  } else if (preset === 'popcorn-burst') {
    rect(0,0,180,320,'#3b285f');rect(0,190,180,130,'#58346a');
    const p=Math.min(1,localTime/1.2);
    rect(61-Math.round(p*18),177,23,24,'#cd8428');rect(97+Math.round(p*18),173,24,28,'#d99a32');
    pixelFlake(70-Math.round(p*2),139-Math.round(p*7),2.1*p);
    for(let i=0;i<18;i++){const a=i*2.399,r=24+((localTime*27+i*7)%46);const x=88+Math.cos(a)*r,y=171+Math.sin(a)*r*.7;rect(x,y,4,4,['#fff1c9','#fff','#ffc46b'][i%3]);}
    text('¡POP!',90,225,14,'#fff5d6','center');
  } else if (preset === 'popcorn-finale') {
    rect(0,0,180,320,'#17416b');rect(0,218,180,102,'#236d9a');
    rect(39,181,102,11,'#fff1d8');rect(43,192,94,73,'#e84757');
    for(let x=48;x<137;x+=25)rect(x,196,11,64,'#fff4df');
    rect(43,258,94,8,'#b82e49');rect(36,176,108,8,'#fff9e9');
    for(let i=0;i<12;i++){const x=49+(i%4)*21+Math.sin(localTime*2+i)*2,y=158-Math.sin(localTime*3+i)*7-Math.floor(i/4)*9;pixelFlake(x,y,.72+(i%2)*.12);}
    for(let i=0;i<7;i++){const x=13+i*24,y=115+Math.floor((localTime*37+i*19)%72);pixelFlake(x,y,.48);}
    for(let i=0;i<18;i++)rect((i*23+Math.floor(localTime*11))%180,95+(i*17)%185,2,2,'#ffe28b');
  } else if (isNight) {
    rect(0,0,180,320,'#101638');
    for (let i=0;i<42;i++) star((i*47)%178, 12+(i*29)%165, i%5===0?3:2);
    rect(126,35,27,27,'#f1e7ae'); rect(134,30,25,25,'#101638');
    mountain(0,225,180,76,'#202b58','#394b82');
    ground(236,'#284c43','#342d4e');
    tree(8,172,.9,'#1d5b4c'); tree(139,168,.95,'#1c604b');
    // Small cabin with lit window
    rect(62,183,55,48,'#74452f'); rect(56,177,67,12,'#9a4e38');
    rect(66,166,45,16,'#54304a'); rect(74,193,14,25,'#33253e');
    rect(94,192,14,13,'#ffd35c'); rect(96,194,10,9,'#fff0a2');
    rect(89,205,4,26,'#4a2b31');
    // Torches and a creeping shadow approach from the right
    rect(42,199,4,23,'#8f5d37'); rect(38,188,12,13,'#ff9c32'); rect(40,184,8,7,'#fff0a0');
    rect(151,194,15,27,'#29684d'); rect(147,186,23,15,'#27794e');
    rect(151,193,4,4,'#f6e84a'); rect(162,193,4,4,'#f6e84a');
    avatar(21 + Math.round(pulse*2),181,1.1,'#e56c38','#283d75',localTime*2);
    text('NOCHE 01',12,91,8,'#b4c9ff');
  } else if (isCave) {
    rect(0,0,180,320,'#191a38');
    caveRock(0,82,180,145,'#33314f');
    for(let i=0;i<9;i++) {
      const x=i*23-4;
      rect(x,83,15,18+(i%3)*9,'#252746');
      rect(x+5,83,5,9,'#575075');
    }
    for(let i=0;i<8;i++) {
      const x=(i*31+10)%180, y=123+(i%3)*29;
      block(x,y,10,i%2?'#a65ab8':'#31b8c4',i%2?'#e9a2eb':'#b3ffff');
      rect(x-3,y+11,16,2,'rgba(68,233,239,.45)');
    }
    rect(0,229,180,91,'#292746'); rect(0,229,180,7,'#5a4c77');
    for(let i=0;i<8;i++) caveRock(i*25-8,226,22,22,'#44405f');
    avatar(72,177,1.2,'#27b8c6','#394b83',localTime*2,'#34243c','#f0bd91','mine');
    rect(98,192,3,22,'#89572e'); rect(94,186,12,10,'#ff9f35'); rect(97,182,7,6,'#fff2a6');
    text('MINA PROFUNDA',12,91,8,'#d7c9ff');
  } else if (isRoom) {
    rect(0,0,180,320,'#342b4b');
    // A pixel-art room with window, posters and a desk, not a voxel set
    rect(12,92,54,56,'#18233e'); rect(17,97,44,46,'#5fb5cd');
    rect(20,100,18,18,'#f6cf73'); rect(38,100,19,18,'#86d7e1');
    rect(20,121,37,18,'#347a89'); rect(36,97,3,46,'#20324b');
    rect(83,99,25,29,'#583a61'); rect(87,103,17,21,'#ffdc73');
    rect(87,103,8,9,'#ff9c4e'); rect(98,113,6,11,'#d45c63');
    // Monitor and green code/pixel landscape
    rect(79,144,75,52,'#191d31'); rect(74,140,85,7,'#717d9a');
    rect(84,150,65,37,'#1b694e');
    for(let i=0;i<6;i++) rect(88,154+i*5,13+(i%3)*5,2,['#8cf29b','#ffe27d','#68d7d1'][i%3]);
    rect(110,156,29,25,'#5cba5e'); rect(110,170,29,11,'#875835');
    rect(119,162,10,8,'#f0cf81');
    rect(112,196,8,20,'#7b849b'); rect(99,214,34,5,'#aeb7c6');
    rect(22,218,138,12,'#985e3e'); rect(28,230,8,42,'#633d36'); rect(146,230,8,42,'#633d36');
    avatar(38,168,1,'#e67644','#354f89',localTime*1.4);
    text(preset==='mojang-studio'?'EQUIPO CREATIVO':'EL PRIMER PROTOTIPO',12,91,8,'#ffe8a9');
    if(preset==='mojang-studio') {
      avatar(108,165,.76,'#38bed0','#65478d',localTime*1.7,'#50302b');
      rect(20,282,138,4,'#ffbd57');
    }
  } else if (preset === 'crafting-workshop') {
    rect(0,0,180,320,'#f1a84e');
    rect(0,170,180,150,'#75452f'); rect(0,170,180,9,'#bd8142');
    for(let x=0;x<180;x+=18) rect(x,186,9,5,'#925a36');
    rect(16,111,148,77,'#402a35'); rect(22,117,136,65,'#e6c38a');
    text('MESA DE TRABAJO',90,124,8,'#573a31','center');
    const itemColors=['#9b693e','#77a7a8','#a8bdca','#d8a64a'];
    for(let i=0;i<4;i++) {
      rect(31+i*31,145,22,22,'#6b503d'); block(34+i*31,148,16,itemColors[i], '#ffffff');
    }
    rect(72,174,36,4,'#59402f');
    avatar(18,186,1.05,'#e96e3d','#354c8c',localTime*1.5,'#55352b','#f0bd91','craft');
    rect(118,201,30,24,'#8e5e37'); rect(123,194,20,8,'#d6a64b');
    pickaxe(138,166,Math.sin(localTime*3)*.15);
  } else if (preset === 'community-build') {
    rect(0,0,180,320,'#ffb46b');
    rect(0,150,180,100,'#ec825e');
    mountain(0,225,180,70,'#8a5b7b','#d27b76');
    ground(242,'#3b9b62','#8b5738');
    // Side-scrolling pixel town, each building has its own silhouette
    for(let i=0;i<5;i++) {
      const x=i*44-((scroll*2)%44);
      const heights=[52,72,42,63,48];
      rect(x+4,205-heights[i],31,heights[i],'#6b547c');
      rect(x+1,201-heights[i],37,7,'#ffc46c');
      for(let row=0;row<3;row++) for(let col=0;col<2;col++) rect(x+9+col*13,213-heights[i]+row*15,7,8,'#ffe08c');
      rect(x+15,205,9,30,'#493653');
    }
    avatar(25,178, .9,'#e85d75','#353f76',localTime*2);
    avatar(72,184, .84,'#32b9c4','#4b387c',localTime*1.7,'#402c29','#f0bd91','build');
    avatar(124,177, .94,'#f2c34f','#36578c',localTime*2.2,'#553324');
    for(let i=0;i<14;i++) {
      const x=(i*37+scroll*3)%180;
      rect(x,145+(i%4)*12,3,3,['#fff0a0','#ffffff','#ffdb68'][i%3]);
    }
  } else if (preset === 'release-gate') {
    rect(0,0,180,320,'#263b70');
    for(let i=0;i<40;i++) star((i*43)%180, 82+(i*31)%170, i%4===0?3:2);
    rect(0,240,180,80,'#254c55'); rect(0,240,180,8,'#48c77b');
    // Arcade-like portal and bright independent skyline
    rect(48,104,84,135,'#ffcc55'); rect(55,111,70,121,'#fa6e72');
    rect(63,120,54,105,'#402b74'); rect(69,128,42,89,'#56d7e4');
    rect(76,136,28,74,'#a7f6d4'); rect(82,142,16,61,'#ffffff');
    avatar(22,194,.82,'#ef713d','#314b84',localTime*2,'#55352b','#f0bd91','celebrate');
    avatar(135,194,.82,'#22bfca','#563d87',localTime*2.3,'#55352b','#f0bd91','celebrate');
    for(let i=0;i<18;i++) {
      const x=(i*29+Math.round(localTime*18))%180;
      const y=92+(i*19)%128+Math.round(Math.sin(localTime*4+i)*5);
      rect(x,y,4,4,['#ffdf66','#ff77a9','#69e4eb','#ffffff'][i%4]);
    }
  } else {
    // Overworld, prototype, block-breaking and finale use distinct camera framing
    rect(0,0,180,320,'#55baf0');
    rect(0,151,180,91,'#8ed8f1');
    mountain(-12,229,105,79,'#537c9c','#b3d4d7');
    mountain(76,226,122,91,'#3e6488','#a9cbd7');
    cloud(3,98,.7); cloud(104,119,.5);
    rect(0,210,180,110,'#3f995c'); rect(0,210,180,10,'#79db57');
    ground(226,'#62c94e','#8b5839');
    tree(8,171,.88); tree(137,164,1.03,'#248f50');
    // River cuts through the landscape in the growth scene
    if(preset==='world-growth') {
      for(let y=218;y<320;y+=14) rect(71+Math.sin(y*.05+localTime*2)*6,y,37,8,'#39c9ed');
      for(let x=0;x<180;x+=26) rect((x+scroll)%180,250,7,3,'#b3f2ff');
      avatar(25,176,.92,'#31b6c7','#354b89',localTime*1.6,'#55352b','#f0bd91','run');
    } else if(preset==='block-break') {
      for(let row=0;row<3;row++) for(let col=0;col<4;col++) block(53+col*19,168+row*19,18,['#8d5b3c','#b77b49','#6e9147'][row%3]);
      avatar(19,183,1.05,'#ec713a','#314783',localTime*2,'#55352b','#f0bd91','mine');
      pickaxe(61,182,Math.sin(localTime*5)*.7);
      for(let i=0;i<12;i++) {
        const a=i*2.399, r=13+Math.sin(localTime*5+i)*6;
        rect(82+Math.cos(a)*r,179+Math.sin(a)*r,3,3,'#ffd86a');
      }
    } else if(preset==='prototype-blocks') {
      for(let row=0;row<3;row++) for(let col=0;col<5;col++) block(49+col*17,164+row*17,16,(row+col)%2?'#8c674b':'#71965a');
      avatar(15,181,1.0,'#ee713d','#304a86',localTime*2,'#55352b','#f0bd91','build');
      rect(49,155,84,4,'#ffdf6c');
    } else if(preset==='creative-finale') {
      rect(70,180,45,52,'#a85c43'); rect(65,174,55,12,'#df9853');
      rect(78,155,28,24,'#bd7852'); rect(83,147,18,13,'#e3ba6e');
      rect(89,193,10,39,'#49324a'); rect(26,206,12,13,'#e9cc79');
      avatar(25,176,1.05,'#ed713e','#324c8b',localTime*1.8,'#55352b','#f0bd91','celebrate');
      avatar(126,182,.9,'#30bbc5','#514080',localTime*2,'#55352b','#f0bd91','celebrate');
      for(let i=0;i<12;i++) rect(6+i*14,140+Math.sin(i+localTime)*5,3,3,'#fff4a6');
    } else {
      avatar(30+Math.round(Math.sin(localTime*3)*3),178,1.12,'#ed713e','#324c8b',localTime*2);
      block(104,170,27,'#26c7d5','#d1ffff');
      block(120,151,18,'#ffd25d','#fff0a1');
      block(134,180,22,'#e86c83','#ffc3d0');
      if(preset==='hook-world') {
        rect(98,206,5,5,'#ffffff'); rect(112,212,4,4,'#ffffff');
        text('MUNDO LIBRE',12,91,8,'#f8ffdb');
      }
    }
  }

  // Multi-plane animation: slow cloud parallax, foreground grass, flags and water glints.
  if (!isNight && !isCave && !isRoom && !isPopcorn && preset !== 'release-gate') {
    cloud(14 + Math.sin(localTime*.35)*5, 83, .28);
    cloud(102 - Math.sin(localTime*.22)*7, 113, .52);
    rect(0,138,180,1,'rgba(255,255,255,.10)');
  }
  if (!isNight && !isCave && !isRoom && !isPopcorn && preset !== 'release-gate') {
    // Foreground reeds move faster than the distant landscape to sell depth.
    for(let i=0;i<17;i++) {
      const x=(i*12-scroll*1.8+180)%180;
      const y=248+(i%3)*12;
      const bend=Math.round(Math.sin(localTime*5+i*.8)*3);
      rect(x,y,2,9,'#285e45');
      rect(x+bend,y-3,2,7,'#4aa75c');
      rect(x+bend+2,y,3,2,'#9bdb72');
    }
  }
  if (preset === 'community-build') {
    // Rooftop flags flutter independently as the camera tracks the growing town.
    for(let i=0;i<4;i++) {
      const x=12+i*43-scroll%12;
      rect(x,128-(i%2)*13,2,20,'#69464a');
      rect(x+2,129-(i%2)*13,10+Math.round(Math.sin(localTime*6+i)*2),6,['#f5c85d','#79d8d1','#ed7b8b','#9e8af0'][i]);
    }
    for(let i=0;i<12;i++) {
      const x=(i*29+Math.floor(localTime*5))%180;
      rect(x,222+(i%4)*7,2,2,'#fff1a1');
    }
  }
  if (preset === 'world-growth') {
    // River reflections travel at a different speed from the ground.
    for(let i=0;i<9;i++) {
      const x=(i*23+Math.floor(localTime*13))%180;
      const y=230+(i%4)*13;
      rect(x,y,8+(i%3)*3,2,'#b3f6fa');
      rect(x+4,y+4,5,1,'rgba(255,255,255,.55)');
    }
  }
  if (preset === 'survival-night') {
    // Fire flicker and fireflies add motion to the dark survival shot.
    const flameH=7+Math.round(Math.sin(localTime*14)*2);
    rect(39,184-flameH/3,10,flameH,'#ff8a2d');
    rect(41,181-flameH/3,6,Math.max(3,flameH-3),'#ffe58c');
    for(let i=0;i<9;i++) {
      const x=(i*41+Math.floor(localTime*7))%180;
      const y=134+(i*23)%104+Math.sin(localTime*3+i)*4;
      rect(x,y,2,2,i%2?'#ffcf68':'#b4e88e');
    }
  }
  if (preset === 'crafting-workshop') {
    // Tiny sparks follow the pickaxe arc; the crafting table gets a warm bounce.
    for(let i=0;i<10;i++) {
      const a=i*2.4+localTime*4;
      const x=137+Math.cos(a)*(9+Math.sin(localTime*7+i)*3);
      const y=182+Math.sin(a)*(7+Math.cos(localTime*5+i)*3);
      rect(x,y,2,2,i%2?'#fff1a4':'#f7d26a');
    }
  }
  // Layered atmosphere: distant parallax silhouettes, volumetric light and pixel particles.
  if (!isNight && !isCave && !isRoom && !isPopcorn) {
    for (let i=0;i<4;i++) {
      const x=((i*59 - localTime*(1.5+i*.35))%230+230)%230-25;
      rect(x,76+i*13,19,2,'rgba(255,255,255,.13)');
      rect(x+4,72+i*13,10,2,'rgba(255,255,255,.16)');
    }
  }
  // Light shafts and local glow are painted into the 2D frame, with no 3D dependency.
  const glow = (x,y,r,color,alpha) => {
    const g=pc.createRadialGradient(x,y,1,x,y,r);
    g.addColorStop(0,color); g.addColorStop(1,'rgba(0,0,0,0)');
    pc.save(); pc.globalAlpha=alpha; pc.fillStyle=g; pc.fillRect(x-r,y-r,r*2,r*2); pc.restore();
  };
  if (isNight) {
    glow(46,190,60,'#ff9c37',.34);
    glow(100,195,50,'#ffcf68',.13);
    for(let i=0;i<18;i++) {
      const x=(i*41+Math.floor(localTime*8))%180;
      const y=125+(i*23)%155+Math.sin(localTime*3+i)*3;
      rect(x,y,2,2,i%3?'#8d9fe4':'#f9d88a');
    }
  } else if (isCave) {
    glow(100,190,65,'#20c9da',.22);
    glow(96,186,28,'#ff9c39',.26);
    for(let i=0;i<20;i++) {
      const x=(i*31+Math.floor(localTime*4))%180;
      const y=95+(i*19)%195;
      rect(x,y,1,2,'#a1dfe0');
    }
  } else if (!isRoom) {
    glow(142,108,94,'#fff0ae',.17);
    for(let i=0;i<28;i++) {
      const x=(i*37+Math.floor(localTime*5))%180;
      const y=142+(i*29)%140+Math.sin(localTime*2+i)*2;
      rect(x,y,2,2,i%4===0?'#fff4b8':'#c5e9a2');
    }
  }
  // Pixel-art texture: small, restrained highlights keep flat surfaces from feeling sterile.
  for(let i=0;i<24;i++) {
    const x=(i*53+17)%180, y=232+(i*17)%82;
    rect(x,y,2,1,i%2?'rgba(255,221,153,.16)':'rgba(20,27,39,.12)');
  }
  // Vignette and a narrow foreground edge create depth without blurring the pixels.
  pc.save();
  const vignette=pc.createRadialGradient(90,154,85,90,154,235);
  vignette.addColorStop(0,'rgba(0,0,0,0)');
  vignette.addColorStop(1,'rgba(5,9,27,.42)');
  pc.fillStyle=vignette; pc.fillRect(0,0,180,320);
  pc.restore();

  // Restore camera transform so interface typography stays pinned to the frame.
  pc.restore();
  pc.setTransform(2, 0, 0, 2, 0, 0);
  // A real pixel-art title card sits inside the illustration; no 3D frame is sampled.
  rect(7,8,166,62,'rgba(12,20,43,.96)');
  rect(13,10,1,58,'rgba(255,255,255,.1)');
  rect(7,68,166,2,'rgba(255,255,255,.16)');
  rect(7,8,4,62,accent);
  text(String(scene.kicker || 'TOPFRAME PIXEL STORY').toUpperCase().slice(0,28),17,14,7,'#9be8e1');
  const title = String(scene.title || scene.voiceText || 'Una historia en píxeles').trim();
  const words = title.split(/\s+/);
  const titleLines = [];
  let current = '';
  for (const word of words) {
    const next = current ? current + ' ' + word : word;
    pc.font = 'bold 11px monospace';
    if (pc.measureText(next).width > 145 && current) { titleLines.push(current); current = word; }
    else current = next;
  }
  if (current) titleLines.push(current);
  titleLines.slice(0,2).forEach((row,index) => text(row,17,28+index*14,11,'#ffffff'));
  // Pixel-perfect upscale: keep nearest-neighbour and no post-render filter.
  pc.imageSmoothingEnabled = false;
  // Copy the independently drawn 2D frame to the 1080×1920 output using nearest-neighbour scaling.
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0,0,W,H);
  const cropWidth = Math.max(1, Math.min(pixelWidth, Math.round(pixelWidth / zoom)));
  const cropHeight = Math.max(1, Math.min(pixelHeight, Math.round(pixelHeight / zoom)));
  const maxCropX = pixelWidth - cropWidth;
  const maxCropY = pixelHeight - cropHeight;
  const cropX = Math.max(0, Math.min(maxCropX, Math.round(maxCropX / 2 + driftX * 2)));
  const cropY = Math.max(0, Math.min(maxCropY, Math.round(maxCropY / 2 + driftY * 2)));
  ctx.drawImage(state.pixelCanvas, cropX, cropY, cropWidth, cropHeight, 0, 0, W, H);
  ctx.restore();
}

function updateExportButtonLabel() {
  if (!ui.export) return;
  if (state.exportMode === 'both') ui.export.textContent = 'Renderizar 2 versiones ↗';
  else ui.export.textContent = state.project?.visualStyle === 'cinematic' ? 'Renderizar versión 3D ↗' : 'Renderizar versión Pixel Art ↗';
}

function activeVisualStyle() {
  return state.renderStyleOverride || state.project?.visualStyle || 'pixel-8bit';
}

function drawVisualHighlight(scene, localTime) {
  const label=String(scene.highlight||'').trim();if(!label||activeVisualStyle()==='pixel-8bit')return;
  const fade=Math.min(1,Math.max(0,localTime/.22),Math.max(0,(scene.duration-localTime)/.2));if(fade<=0)return;
  ctx.save();ctx.globalAlpha=fade;ctx.font='900 43px Arial,sans-serif';
  const width=Math.min(W-110,Math.max(360,ctx.measureText(label).width+94)),height=92,x=(W-width)/2,y=218;
  ctx.fillStyle='rgba(8,17,34,.78)';ctx.beginPath();ctx.roundRect(x,y,width,height,22);ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle=scene.accent||'#ffd447';ctx.stroke();
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.65)';ctx.shadowBlur=12;
  ctx.fillText(label,W/2,y+height/2,width-42);ctx.restore();
}

function drawCaptions(scene, localTime) {
  const cue = (scene.captions || []).find((item) => localTime >= item.start && localTime < item.end);
  if (!cue) return;
  const maxWidth = W - 160;
  const pixelArt = activeVisualStyle() === 'pixel-8bit';
  let fontSize = 52;
  let font = pixelArt ? '900 ' + fontSize + 'px "Courier New", monospace' : '800 ' + fontSize + 'px Arial, sans-serif';
  let lines = wrapLines(cue.text, maxWidth - 72, font);
  // Smaller subtitles, with every word retained even for unusually long cues.
  while (fontSize > 38 && (lines.length * fontSize * 1.2 > 560 || lines.some((line) => {
    ctx.font = pixelArt ? '900 ' + fontSize + 'px "Courier New", monospace' : '800 ' + fontSize + 'px Arial, sans-serif';
    return ctx.measureText(line).width > maxWidth - 72;
  }))) {
    fontSize -= 2;
    font = pixelArt ? '900 ' + fontSize + 'px "Courier New", monospace' : '800 ' + fontSize + 'px Arial, sans-serif';
    lines = wrapLines(cue.text, maxWidth - 72, font);
  }
  if (!lines.length) return;
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lineHeight = Math.round(fontSize * 1.2);
  const paddingY = 20;
  const boxHeight = lines.length * lineHeight + paddingY * 2;
  const measuredWidth = Math.max(...lines.map((line) => ctx.measureText(line).width));
  const boxWidth = Math.min(maxWidth, Math.max(240, measuredWidth + 72));
  const x = (W - boxWidth) / 2;
  const y = Math.max(72, H - 225 - boxHeight);
  const radius = pixelArt ? 5 : 24;
  ctx.fillStyle = pixelArt ? 'rgba(8,12,32,.96)' : 'rgba(0,0,0,.88)';
  ctx.beginPath();
  ctx.moveTo(x + radius, y); ctx.lineTo(x + boxWidth - radius, y);
  ctx.quadraticCurveTo(x + boxWidth, y, x + boxWidth, y + radius);
  ctx.lineTo(x + boxWidth, y + boxHeight - radius);
  ctx.quadraticCurveTo(x + boxWidth, y + boxHeight, x + boxWidth - radius, y + boxHeight);
  ctx.lineTo(x + radius, y + boxHeight); ctx.quadraticCurveTo(x, y + boxHeight, x, y + boxHeight - radius);
  ctx.lineTo(x, y + radius); ctx.quadraticCurveTo(x, y, x + radius, y); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = pixelArt ? (scene.accent || '#ffd447') : 'rgba(255,255,255,.35)';
  ctx.lineWidth = pixelArt ? 5 : 2;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#000000';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;
  lines.forEach((line, index) => {
    const lineY = y + paddingY + lineHeight * (index + 0.5);
    ctx.strokeStyle = 'rgba(0,0,0,.95)';
    ctx.lineWidth = 7;
    ctx.lineJoin = 'round';
    ctx.strokeText(line, W / 2, lineY, maxWidth - 56);
    ctx.fillText(line, W / 2, lineY, maxWidth - 56);
  });
  ctx.restore();
}

function drawGraphic(scene, localTime) {
  const accent = scene.accent || '#a78bfa';
  const t = Math.min(1, localTime / Math.max(.1, scene.duration));
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, scene.background || '#12182a');
  bg.addColorStop(1, '#090d16');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = .18;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(W * .75, H * .3, 430 + Math.sin(t * Math.PI) * 35, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  const lines = ['IDEA', 'HISTORIA', 'IMPACTO'];
  lines.forEach((label, index) => {
    const y = 730 + index * 155;
    ctx.globalAlpha = Math.min(1, Math.max(0, (localTime - index * .22) * 3));
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 72px Arial, sans-serif';
    ctx.fillText(label, 100, y);
    ctx.fillStyle = accent;
    ctx.fillRect(100, y + 22, 15 + 470 * Math.min(1, (localTime + .2) / 1.1), 5);
  });
  ctx.globalAlpha = 1;
}
async function prepareThree() {
  if (!THREE) THREE = await import('three');
  ensureRenderer();
  const needsIsleModels = state.project?.scenes?.some((scene) => scene.preset === 'isle-practice');
  if (!needsIsleModels || state.isleModels) return;
  const [{ GLTFLoader }, skeletonUtils] = await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/utils/SkeletonUtils.js')
  ]);
  const loader = new GLTFLoader();
  const [hero, archer, explorer] = await Promise.all([
    loader.loadAsync('/assets/models/base-animations.glb'),
    loader.loadAsync('/assets/models/skeleton-animations.glb'),
    loader.loadAsync('/assets/models/explorer-animations.glb')
  ]);
  state.skeletonClone = skeletonUtils.clone;
  state.isleModels = { hero, archer, explorer };
}
function ensureRenderer() {
  if (!THREE) throw new Error('Three.js todavía no está cargado.');
  if (state.renderer) return state.renderer;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  state.renderer = renderer;
  return renderer;
}
function buildThreeWorld(sceneData) {
  const renderer = ensureRenderer();
  const addKitchenSet = (stove=false) => {
    // Bright, uncluttered contemporary kitchen: warm plaster, handmade cream tile and pale oak.
    addKitchenBox(0,5.6,-6.0,20,12.4,.38,'#f2eee5',.92);
    addKitchenBox(0,2.55,-5.76,19.6,4.25,.05,'#e8e4dc',.94);
    const tileColors=['#f8f5ee','#f1eee7','#e9eee7','#f4eee4'];
    for(let row=0;row<5;row++)for(let col=0;col<17;col++){
      const x=-8.2+col*1.03+(row%2)*.5,y=.92+row*.72;
      addKitchenBox(x,y,-5.68,.98,.67,.065,tileColors[(row+col*3)%tileColors.length],.78);
    }
    // Oak base cabinets and inset drawer fronts.
    addKitchenBox(0,-.88,-3.15,19,2.15,2.6,'#b9875b',.72);
    for(let col=0;col<8;col++){
      const x=-8.25+col*2.35;
      addKitchenBox(x,-.86,-1.82,2.18,1.85,.09,col%2?'#d7b58c':'#c99d70',.62);
      addKitchenBox(x,-.20,-1.735,.55,.055,.035,'#80634e',.42,.2);
      addKitchenBox(x,-1.48,-1.735,.55,.055,.035,'#80634e',.42,.2);
    }
    addKitchenBox(0,.22,-1.25,20,.28,7.15,'#eee8dc',.31,.0,{clearcoat:.24,clearcoatRoughness:.28});
    addKitchenBox(0,.065,-1.25,20,.07,7.15,'#b9aa96',.5);
    // Upper cabinets frame the cooking space but leave the central wall airy.
        // One compact oak cabinet and a sunlit window sit inside the narrow 9:16 crop.
    addKitchenBox(-2.05,7.35,-5.42,2.65,3.0,.78,'#d0b18b',.68);
    addKitchenBox(-2.05,7.35,-4.99,2.48,2.72,.09,'#d8b88f',.6);
    addKitchenBox(-2.95,7.34,-4.91,.07,.42,.06,'#8b755f',.42,.32);
    addKitchenBox(2.05,7.2,-5.28,3.18,3.35,.14,'#b4875a',.58);
    const windowSky = addKitchenBox(2.05,7.2,-5.51,2.82,2.96,.035,'#e9a36b',.42,.0,{emissive:'#a94f29',emissiveIntensity:.16});
    windowSky.userData.popcornWindowSky = true;
    scene.userData.popcornWindowSky = windowSky;
    addKitchenBox(1.15,6.0,-5.48,.95,.46,.05,'#6f6b52',.9);
    addKitchenBox(2.1,6.13,-5.47,1.45,.38,.05,'#65664f',.9);
    addKitchenBox(3.0,6.02,-5.48,.86,.52,.05,'#727058',.9);
    addKitchenBox(1.05,8.05,-5.48,.85,.16,.04,'#f4d1a3',.9);
    addKitchenBox(2.55,8.2,-5.48,.72,.13,.04,'#f4d1a3',.9);
    addKitchenBox(2.05,7.2,-5.17,2.9,3.08,.055,'#f3d5b0',.16,.0,{transparent:true,opacity:.10});
    addKitchenBox(2.05,7.2,-5.1,.11,3.14,.08,'#f8f5eb',.35);
    addKitchenBox(2.05,7.2,-5.09,2.98,.12,.08,'#f8f5eb',.35);
    addKitchenBox(2.05,7.2,-5.08,.12,3.12,.08,'#f8f5eb',.35);
    // A small ceramic herb pot and leaves.
    addKitchenCylinder(-2.95,.88,-2.25,.36,.29,.78,'#6faaa1',.3,0,40,{clearcoat:.65});
    for(let i=0;i<6;i++){
      const leaf=new THREE.Mesh(new THREE.SphereGeometry(.22,20,14),physical(i%2?'#4f8b58':'#6ea86b',.72));
      leaf.scale.set(.42,1.65,.26);leaf.position.set(-2.95+Math.sin(i*1.7)*.30,1.48+(i%3)*.1,-2.25+Math.cos(i*1.7)*.18);leaf.rotation.z=(i-2.5)*.22;attachMesh(leaf);
    }
    // A slim oil bottle and a small utensil crock add recognisable kitchen detail.
    addKitchenCylinder(2.88,.88,-2.65,.25,.21,.86,'#88b8a2',.2,0,40,{transparent:true,opacity:.76,clearcoat:1});
    addKitchenCylinder(2.88,1.39,-2.65,.085,.085,.18,'#ded8c8',.3);
    addKitchenCylinder(1.95,.86,-2.85,.34,.29,.72,'#e6dfd1',.34,0,40,{clearcoat:.5});
    for(let i=0;i<2;i++){
      const handle=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.45,12),physical('#a7784d',.64));
      handle.position.set(1.87+i*.14,1.82,-2.85);handle.rotation.z=(i-.5)*.12;attachMesh(handle);
    }
    if(stove){
      addKitchenBox(0,.405,.15,6.6,.10,4.35,'#202b34',.22,.18,{clearcoat:.72,clearcoatRoughness:.18});
      for(const x of [-1.65,1.65])for(const z of [-.9,.95]){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(.77,.055,12,64),physical('#7d8a91',.3,.68));
        ring.rotation.x=Math.PI/2;ring.position.set(x,.48,z);attachMesh(ring);
        const inner=new THREE.Mesh(new THREE.TorusGeometry(.43,.035,10,48),physical('#4d5a61',.34,.55));
        inner.rotation.x=Math.PI/2;inner.position.set(x,.49,z);attachMesh(inner);
      }
      for(let i=0;i<4;i++)addKitchenCylinder(-2.65+i*.58,.54,2.12,.12,.12,.12,'#aab7be',.25,.65,24);
    }
  };
  const addWoodBoard = (x=0,y=.48,z=.1) => {
    addKitchenBox(x,y,z,4.9,.14,2.95,'#c79763',.76);
    addKitchenBox(x,y+.077,z,4.55,.018,2.62,'#d5ac7f',.8);
  };
  const addCuttingBoardKernels = () => {
    for(let i=0;i<7;i++){
      const x=-1.7+(i%4)*1.02,z=-.78+Math.floor(i/4)*.96;
      addPopKernel(x,.76+(i%3)*.025,z,.23);
    }
  };
  const addGlassSaucepan = () => {
    const bottom=new THREE.Mesh(new THREE.CylinderGeometry(1.82,1.72,.24,72),physical('#aab9bf',.24,.72,{clearcoat:.95}));
    bottom.position.set(0,.58,.15);attachMesh(bottom);
    const wall=new THREE.Mesh(new THREE.CylinderGeometry(1.84,1.68,2.05,72,1,true),new THREE.MeshPhysicalMaterial({color:'#b9e6ea',roughness:.12,metalness:.02,transparent:true,opacity:.19,side:THREE.DoubleSide,clearcoat:1,clearcoatRoughness:.08,depthWrite:false}));
    wall.position.set(0,1.725,.15);attachMesh(wall);wall.castShadow=false;wall.receiveShadow=false;
    const rim=new THREE.Mesh(new THREE.TorusGeometry(1.84,.095,16,96),physical('#b9c8cc',.2,.68,{clearcoat:1}));
    rim.rotation.x=Math.PI/2;rim.position.set(0,2.75,.15);attachMesh(rim);
    for(const side of [-1,1]){
      const grip=new THREE.Mesh(new THREE.TorusGeometry(.52,.13,14,48),physical('#374b56',.42,.18));
      grip.position.set(side*2.0,2.15,.15);grip.rotation.y=Math.PI/2;attachMesh(grip);
      addKitchenBox(side*1.94,2.15,.15,.52,.22,.26,'#465963',.38,.12);
    }
    addKitchenCylinder(0,.71,.15,1.5,1.5,.08,'#ded7ca',.3,.15,64);
    const burnerGlow=new THREE.PointLight(0xff9b4e,2.6,3.8);burnerGlow.position.set(0,.58,.15);scene.add(burnerGlow);
  };
  const addCinemaBucket = () => {
    // Classic striped cinema carton, with restrained scale and a clean printed front.
    const stripeCanvas=document.createElement('canvas');stripeCanvas.width=512;stripeCanvas.height=512;
    const stripeCtx=stripeCanvas.getContext('2d');
    stripeCtx.fillStyle='#fff6e8';stripeCtx.fillRect(0,0,512,512);
    for(let x=0;x<512;x+=128){stripeCtx.fillStyle='#c93b36';stripeCtx.fillRect(x,0,64,512);}
    const stripeTexture=new THREE.CanvasTexture(stripeCanvas);stripeTexture.colorSpace=THREE.SRGBColorSpace;
    const cartonMat=new THREE.MeshPhysicalMaterial({map:stripeTexture,roughness:.52,metalness:0,clearcoat:.12,clearcoatRoughness:.6});
    const body=new THREE.Mesh(new THREE.CylinderGeometry(1.03,.78,2.28,72,1,false),cartonMat);
    body.position.set(0,1.50,0);attachMesh(body);
    const topRim=new THREE.Mesh(new THREE.TorusGeometry(1.025,.075,12,96),physical('#fff4e2',.42,.0,{clearcoat:.25}));
    topRim.rotation.x=Math.PI/2;topRim.position.set(0,2.65,0);attachMesh(topRim);
    const bottomRim=new THREE.Mesh(new THREE.TorusGeometry(.79,.055,10,80),physical('#f2ddc4',.58));
    bottomRim.rotation.x=Math.PI/2;bottomRim.position.set(0,.39,0);attachMesh(bottomRim);
    // Printed front label, physically attached to the package.
    const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=180;
    const labelCtx=labelCanvas.getContext('2d');
    labelCtx.fillStyle='#fff1d9';labelCtx.fillRect(0,0,512,180);
    labelCtx.fillStyle='#b83232';labelCtx.fillRect(0,0,512,42);
    labelCtx.fillStyle='#9e2828';labelCtx.textAlign='center';labelCtx.textBaseline='middle';
    labelCtx.font='900 66px Arial';labelCtx.fillText('POCHOCLOS',256,112);
    const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.colorSpace=THREE.SRGBColorSpace;
    const label=new THREE.Mesh(new THREE.PlaneGeometry(1.42,.50),new THREE.MeshBasicMaterial({map:labelTexture,transparent:true}));
    label.position.set(0,1.48,1.025);attachMesh(label);
    // A modest mound of fresh popcorn, kept inside the rim.
    for(let i=0;i<17;i++){
      const a=i*2.399,r=.12+(i%4)*.19,y=2.72+(i%5)*.105;
      const puff=addPopcornFlake(Math.cos(a)*r,y,Math.sin(a)*r,.48+(i%3)*.055,{type:'float',phase:i*.37});
      puff.rotation.set(i*.17,i*.73,i*.29);
    }
    for(const [x,z,s] of [[-1.45,.35,.43],[1.34,.22,.40],[-.92,1.10,.37]]) addPopcornFlake(x,.57,z,s);
  };
  const preset = sceneData.preset || 'voxel-world';
  const isKitchenFoodScene = preset.startsWith('popcorn-');
  const background = isKitchenFoodScene ? '#eee9df' : (sceneData.background || '#101b2b');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  scene.fog = isKitchenFoodScene ? new THREE.Fog('#eee9df', 30, 70) : new THREE.Fog(background, 16, 48);
  const camera = new THREE.PerspectiveCamera(isKitchenFoodScene ? 37 : (preset === 'isle-practice' ? 37 : 42), W / H, .1, 120);
  const cameraBase = isKitchenFoodScene ? { x: .6, y: 5.2, z: 15.8 } : { x: 10, y: 10, z: 16 };
  const cameraTarget = isKitchenFoodScene ? { x: 0, y: 2.65, z: 0 } : { x: 0, y: 1.4, z: 0 };
  const hemisphere = new THREE.HemisphereLight(isKitchenFoodScene ? 0xffe2c2 : (preset === 'isle-practice' ? 0xb8edff : 0xc7dcff), isKitchenFoodScene ? 0x78604e : (preset === 'isle-practice' ? 0x315b3c : 0x2d3340), isKitchenFoodScene ? 2.05 : (preset === 'isle-practice' ? 2.25 : 2));
  scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(isKitchenFoodScene ? 0xffc078 : (preset === 'isle-practice' ? 0xffedc4 : 0xffe4c2), isKitchenFoodScene ? 3.45 : (preset === 'isle-practice' ? 3.35 : 3.1));
  sun.position.set(isKitchenFoodScene ? -7 : -8, 13, 8);
  if (isKitchenFoodScene) { sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -9; sun.shadow.camera.right = 9; sun.shadow.camera.top = 13; sun.shadow.camera.bottom = -5; sun.shadow.bias = -.00012; }
  scene.add(sun);
  if (preset === 'isle-practice') {
    sun.castShadow = true;
    sun.shadow.mapSize.set(1536, 1536);
    sun.shadow.camera.left = -19;
    sun.shadow.camera.right = 19;
    sun.shadow.camera.top = 19;
    sun.shadow.camera.bottom = -19;
    sun.shadow.camera.near = .5;
    sun.shadow.camera.far = 52;
    sun.shadow.bias = -.00016;
    sun.position.set(-10, 18, 11);
    sun.shadow.camera.updateProjectionMatrix();
  }
  const fill = new THREE.DirectionalLight(isKitchenFoodScene ? 0xffe3c1 : 0x7bb9ff, isKitchenFoodScene ? 1.05 : .7);
  fill.position.set(7, 6, -8);
  scene.add(fill);
  let rim = null, soft = null;
  if (isKitchenFoodScene) {
    rim = new THREE.DirectionalLight(0xffa84f, .95); rim.position.set(2, 8, 8); scene.add(rim);
    soft = new THREE.PointLight(0xffc078, 18, 24); soft.position.set(-4, 5.2, 5); scene.add(soft);
    scene.userData.popcornLighting = {hemisphere,sun,fill,rim,soft};
  }

  const group = new THREE.Group();
  scene.add(group);
  const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
  const materialCache = new Map();
  const material = (color, roughness = .86, metalness = .02, emissive = null) => {
    const key = [color, roughness, metalness, emissive || ''].join('|');
    if (!materialCache.has(key)) materialCache.set(key, new THREE.MeshStandardMaterial({
      color, roughness, metalness,
      ...(emissive ? { emissive, emissiveIntensity: .25 } : {})
    }));
    return materialCache.get(key);
  };
  const physicalMaterialCache = new Map();
  const physical = (color, roughness = .55, metalness = .0, extra = {}) => {
    const extraKey=Object.keys(extra).sort().map((key)=>key+':'+(extra[key]?.uuid || String(extra[key]))).join('|');
    const key=[color,roughness,metalness,extraKey].join('|');
    if(!physicalMaterialCache.has(key))physicalMaterialCache.set(key,new THREE.MeshPhysicalMaterial({color,roughness,metalness,clearcoat:extra.clearcoat??.18,clearcoatRoughness:extra.clearcoatRoughness??.42,...extra}));
    return physicalMaterialCache.get(key);
  };
  const attachMesh = (mesh, target = group) => { mesh.castShadow = true; mesh.receiveShadow = true; target.add(mesh); return mesh; };
  const boxGeometryCache = new Map();
  const addKitchenBox = (x,y,z,sx,sy,sz,color,roughness=.68,metalness=0,extra={}) => {
    const dimensionKey=[sx,sy,sz].join('|');
    if(!boxGeometryCache.has(dimensionKey))boxGeometryCache.set(dimensionKey,new THREE.BoxGeometry(sx,sy,sz));
    const mesh = new THREE.Mesh(boxGeometryCache.get(dimensionKey), physical(color,roughness,metalness,extra));
    mesh.position.set(x,y,z); return attachMesh(mesh);
  };
  const addKitchenCylinder = (x,y,z,rt,rb,h,color,roughness=.48,metalness=0,radial=48,extra={}) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,radial), physical(color,roughness,metalness,extra));
    mesh.position.set(x,y,z); return attachMesh(mesh);
  };
  let grainBumpTexture = null;
  const makeFoodBumpTexture = (seed=17) => {
    const canvas = document.createElement('canvas'); canvas.width=256; canvas.height=128;
    const g=canvas.getContext('2d'); g.fillStyle='#858585'; g.fillRect(0,0,256,128);
    let value=seed; const rand=()=>{value=(value*1664525+1013904223)>>>0;return value/4294967296;};
    for(let i=0;i<3600;i++){const v=Math.round(92+rand()*74);g.fillStyle='rgb('+v+','+v+','+v+')';const size=rand()>.92?2:1;g.fillRect(Math.floor(rand()*256),Math.floor(rand()*128),size,size);}
    const texture=new THREE.CanvasTexture(canvas);texture.wrapS=THREE.RepeatWrapping;texture.wrapT=THREE.RepeatWrapping;texture.colorSpace=THREE.NoColorSpace;return texture;
  };
  const getGrainBump = () => grainBumpTexture || (grainBumpTexture=makeFoodBumpTexture(31));
  const makeCube = (x, y, z, color, scale = [1, 1, 1], options = {}) => {
    const mesh = new THREE.Mesh(cubeGeometry, material(color, options.roughness, options.metalness, options.emissive));
    mesh.position.set(x, y, z);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.userData.baseY = y;
    if (options.float !== undefined) mesh.userData.float = options.float;
    group.add(mesh);
    return mesh;
  };
  const makePlane = (color, width = 34, height = 34, y = -.55) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material(color, 1));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    group.add(mesh);
    return mesh;
  };
  const makeSphere = (x, y, z, radius, color, emissive = null) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), material(color, .72, .02, emissive));
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  const addTree = (x, z, trunk = '#76543b', leaves = '#557f59', size = 1) => {
    for (let y = 0; y < 3; y++) makeCube(x, .3 + y * .82 * size, z, trunk, [.38 * size, .9 * size, .38 * size]);
    for (let y = 0; y < 3; y++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (Math.abs(dx) + Math.abs(dz) < 3) makeCube(x + dx * .68 * size, 2.2 * size + y * .48 * size, z + dz * .68 * size, leaves, [.82 * size, .7 * size, .82 * size]);
        }
      }
    }
  };
  const addVoxelHills = (wide = 5, depth = 7, offset = 0) => {
    for (let x = -wide; x <= wide; x++) {
      for (let z = -depth; z <= depth; z++) {
        const height = 1 + Math.floor((Math.sin(x * 1.4 + offset) + Math.cos(z * 1.05) + 2) * .72);
        for (let y = 0; y < height; y++) {
          const top = y === height - 1;
          makeCube(x * 1.03, y * 1.02, z * 1.03, top ? '#75936c' : (y === 0 ? '#6b5948' : '#8e795e'));
        }
      }
    }
  };

  const makeTextPanel = (x, y, z, width, height, lines, colors = {}) => {
    const canvas = document.createElement('canvas');
    canvas.width = 768; canvas.height = 512;
    const g = canvas.getContext('2d');
    g.fillStyle = colors.background || '#e8e1cf'; g.fillRect(0, 0, canvas.width, canvas.height);
    g.fillStyle = colors.ink || '#202a34';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const list = Array.isArray(lines) ? lines : [lines];
    const fontSize = list.length > 2 ? 62 : 82;
    g.font = '800 ' + fontSize + 'px Arial';
    list.forEach((line, i) => g.fillText(String(line), canvas.width / 2, 150 + i * 108, 700));
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture }));
    panel.position.set(x, y, z); group.add(panel); return panel;
  };
  const createIsleActor = (key, position, yaw, targetHeight, clipName) => {
    const source = state.isleModels?.[key];
    if (!source || !state.skeletonClone) throw new Error('No se cargó el modelo GLB: ' + key);
    const root = state.skeletonClone(source.scene);
    const sourceBounds = new THREE.Box3().setFromObject(root);
    const sourceSize = sourceBounds.getSize(new THREE.Vector3());
    const sourceCenter = sourceBounds.getCenter(new THREE.Vector3());
    const scale = targetHeight / Math.max(.001, sourceSize.y);
    root.scale.setScalar(scale);
    root.position.set(
      position[0] - sourceCenter.x * scale,
      -sourceBounds.min.y * scale,
      position[1] - sourceCenter.z * scale
    );
    root.rotation.y = yaw;
    root.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
        if (object.material) {
          object.material.side = THREE.FrontSide;
          object.material.needsUpdate = true;
        }
      }
    });
    group.add(root);
    const mixer = new THREE.AnimationMixer(root);
    const clips = source.animations || [];
    const clip = clips.find((item) => item.name === clipName) || clips.find((item) => item.name === 'idle') || clips[0];
    let action = null;
    if (clip) {
      action = mixer.clipAction(clip);
      const oneShot = ['slash', 'attack', 'thrust', 'disparo'].includes(clip.name);
      action.setLoop(oneShot ? THREE.LoopOnce : THREE.LoopRepeat, oneShot ? 1 : Infinity);
      action.clampWhenFinished = oneShot;
      action.play();
    }
    return { root, mixer, clip, action, start: root.position.clone(), key };
  };

  const addSkyAndClouds = (warm = false) => {
    const cloud = warm ? '#f3d8bd' : '#f0f6f4';
    makeSphere(-8, 12, -17, 2.1, warm ? '#f6bd70' : '#ffe7a6', warm ? '#d98d50' : '#e3bf72');
    for (const [x,y,z,s] of [[-9,10,-15,1.2],[-7.7,10.5,-15,1.4],[-6.4,10,-15,.9],[3,12,-18,1.2],[4.3,12.4,-18,1.5],[5.8,12,-18,1.0],[-1,9,-22,1.1],[.2,9.3,-22,1.3]]) {
      makeCube(x,y,z,cloud,[s*1.5,.42*s,s*.75],{float:(x+z)*.07});
    }
    for (let i=0;i<15;i++) {
      const x=-12+i*1.7;
      const h=2.4+Math.abs(Math.sin(i*1.4))*3.2;
      makeCube(x,h,-20-(i%3)*2,i%2?'#7894a2':'#849c9b',[2.0,h,1.1]);
    }
  };


  const addAvatar = (x, z, shirt, pants, skin = '#e8ae86', scale = 1, hair = '#4a2d27') => {
    const avatar = new THREE.Group();
    const part = (color, px, py, pz, sx, sy, sz) => {
      const mesh = new THREE.Mesh(cubeGeometry, material(color, .82, .01));
      mesh.position.set(px * scale, py * scale, pz * scale);
      mesh.scale.set(sx * scale, sy * scale, sz * scale);
      avatar.add(mesh);
      return mesh;
    };
    part(pants, -.2, .38, 0, .36, .78, .4);
    part(pants, .2, .38, 0, .36, .78, .4);
    part(shirt, 0, 1.16, 0, .82, .9, .48);
    part(skin, 0, 1.94, 0, .67, .67, .62);
    part(hair, 0, 2.28, -.03, .7, .18, .66);
    part(skin, -.48, 1.18, 0, .25, .82, .28);
    part(skin, .48, 1.18, 0, .25, .82, .28);
    avatar.position.set(x, 0, z);
    group.add(avatar);
    return avatar;
  };
  const addBrightTerrain = (wide = 7, depth = 9, seed = 0) => {
    makePlane('#239bdf', 46, 50, -.72);
    for (let x = -wide; x <= wide; x++) {
      for (let z = -depth; z <= depth; z++) {
        const wave = Math.sin(x * 1.13 + seed) + Math.cos(z * .83 - seed) + Math.sin((x + z) * .31);
        const h = 1 + Math.max(0, Math.floor((wave + 1.4) * .62));
        for (let y = 0; y < h; y++) {
          const top = y === h - 1;
          const color = top
            ? ((x + z + seed) % 5 === 0 ? '#77ed47' : '#48cf42')
            : (y === 0 ? '#a66b3e' : '#80502f');
          makeCube(x, y * .92, z, color);
        }
      }
    }
    for (const [x, z, size] of [[-6,-5,1.15],[-2,-8,.85],[5,-5,1.05],[7,2,.9],[-6,4,.95],[2,6,.9]]) {
      addTree(x, z, '#8c542f', '#31b94b', size);
    }
    for (let i = 0; i < 14; i++) {
      const x = -6 + (i % 7) * 2;
      const z = 1 + Math.floor(i / 7) * 3;
      makeCube(x, 1.2, z, ['#ff4f82','#ffd93d','#25d9e7','#ff9c36'][i % 4], [.16,.28,.16], { float: i * .4, emissive: ['#ff4f82','#ffd93d','#25d9e7','#ff9c36'][i % 4] });
    }
  };
  const addConfetti = (count = 36, radius = 8, y = 5) => {
    const colors = ['#ff4f82','#ffd93d','#25d9e7','#9b65ff','#ff9238','#65ed55'];
    for (let i = 0; i < count; i++) {
      const angle = i * 2.399;
      const r = 1.5 + (i % 9) * radius / 10;
      makeCube(Math.cos(angle) * r, y + Math.sin(i * 1.7) * 2.4, Math.sin(angle) * r, colors[i % colors.length], [.12,.35,.12], { float: i * .27, emissive: colors[i % colors.length] });
    }
  };

  const addPopKernel = (x,y,z,scale=1,motion=null) => {
    const root=new THREE.Group();
    const geometry=new THREE.SphereGeometry(1,72,52);
    const positions=geometry.attributes.position;
    for(let i=0;i<positions.count;i++){
      const px=positions.getX(i),py=positions.getY(i),pz=positions.getZ(i);
      const taper=.83+.22*(1-py)*.5;
      const crown=Math.max(0,py-.84)*.12;
      positions.setXYZ(i,px*taper*.87,py*.78-crown,pz*taper*.68);
    }
    geometry.computeVertexNormals();
    const kernelMat=physical('#e9a92f',.31,.0,{clearcoat:.42,clearcoatRoughness:.28,bumpMap:getGrainBump(),bumpScale:.018});
    const body=attachMesh(new THREE.Mesh(geometry,kernelMat),root);body.rotation.z=.10;
    const crown=attachMesh(new THREE.Mesh(new THREE.SphereGeometry(.49,40,28),physical('#f7c64e',.36,.0,{clearcoat:.32,bumpMap:getGrainBump(),bumpScale:.012})),root);
    crown.scale.set(.92,.26,.72);crown.position.set(-.08,.43,.025);
    const tip=attachMesh(new THREE.Mesh(new THREE.SphereGeometry(.16,24,18),physical('#c78322',.52,.0)),root);
    tip.scale.set(.9,.7,.8);tip.position.set(.63,-.25,.015);
    root.position.set(x,y,z);root.scale.setScalar(scale);
    if(motion)root.userData.popMotion={...motion,baseX:x,baseY:y,baseZ:z,baseScale:scale};
    group.add(root);return root;
  };
  const addPopcornFlake = (x,y,z,scale=1,motion=null) => {
    // Smooth, compact six-lobed silhouette. No noisy bump map or dark speck overlays.
    const root=new THREE.Group();
    const lobeGeo=new THREE.SphereGeometry(1,40,28);
    const attr=lobeGeo.attributes.position;
    for(let i=0;i<attr.count;i++){
      const px=attr.getX(i),py=attr.getY(i),pz=attr.getZ(i);
      const ripple=1+.022*Math.sin(px*5.4+py*3.2)*Math.cos(pz*4.8-py*2.1);
      attr.setXYZ(i,px*ripple,py*ripple,pz*ripple);
    }
    lobeGeo.computeVertexNormals();lobeGeo.computeBoundingSphere();
    const cream=physical('#fff5e5',.9,.0,{clearcoat:.04,clearcoatRoughness:.92});
    const warm=physical('#f3e5ca',.92,.0,{clearcoat:.025,clearcoatRoughness:.95});
    const lobes=[
      [0,.015,0,.255,.27,.245,cream],
      [-.19,.09,.015,.205,.235,.205,warm],
      [.19,.105,-.018,.215,.245,.21,cream],
      [-.08,-.16,.105,.205,.22,.205,cream],
      [.105,-.12,-.115,.205,.225,.20,warm],
      [.015,.20,-.07,.18,.20,.18,cream]
    ];
    lobes.forEach(([px,py,pz,sx,sy,sz,mat],i)=>{
      const lobe=attachMesh(new THREE.Mesh(lobeGeo,mat),root);
      lobe.position.set(px,py,pz);lobe.scale.set(sx,sy,sz);
      lobe.rotation.set((i%3)*.13,(i%4)*.19,(i-2)*.075);
    });
    root.position.set(x,y,z);root.scale.setScalar(scale);
    if(motion)root.userData.popMotion={...motion,baseX:x,baseY:y,baseZ:z,baseScale:scale};
    group.add(root);return root;
  };
  const addPopDrop = (x,y,z,phase=0) => {
    const drop=new THREE.Mesh(new THREE.SphereGeometry(.13,20,16),new THREE.MeshPhysicalMaterial({color:'#52d9f2',roughness:.12,metalness:.08,clearcoat:.9,emissive:'#087b9c',emissiveIntensity:.18}));
    drop.scale.set(.82,1.22,.82); drop.position.set(x,y,z);
    drop.userData.popMotion={type:'drop',baseX:x,baseY:y,baseZ:z,phase}; attachMesh(drop); return drop;
  };
  const addSteamPuff = (x,y,z,phase=0,scale=1) => {
    const puff=new THREE.Mesh(new THREE.SphereGeometry(.25,20,16),new THREE.MeshStandardMaterial({color:'#f7fbff',roughness:.24,transparent:true,opacity:.36,depthWrite:false}));
    puff.scale.set(scale,scale*1.45,scale); puff.position.set(x,y,z);
    puff.userData.popMotion={type:'steam',baseX:x,baseY:y,baseZ:z,phase,baseScale:scale}; attachMesh(puff); return puff;
  };
  const addPopShellHalf = (side,x=0,y=2.4,z=0) => {
    const shellGeometry=new THREE.SphereGeometry(.96,64,48,side<0?0:Math.PI,Math.PI);
    const shellPositions=shellGeometry.attributes.position;
    for(let i=0;i<shellPositions.count;i++){
      const px=shellPositions.getX(i),py=shellPositions.getY(i),pz=shellPositions.getZ(i);
      const taper=.83+.22*(1-py)*.5;
      shellPositions.setXYZ(i,px*taper*.87,py*.78-Math.max(0,py-.84)*.12,pz*taper*.68);
    }
    shellGeometry.computeVertexNormals();
    const shell=new THREE.Mesh(shellGeometry,physical('#dfa338',.38,.0,{clearcoat:.3,bumpMap:getGrainBump(),bumpScale:.014}));
    shell.scale.set(.96,.66,.58); shell.position.set(x,y,z);
    shell.userData.popMotion={type:'shell',side,baseX:x,baseY:y,baseZ:z}; attachMesh(shell); return shell;
  };
  const addPressureRing = (radius,y,delay=0) => {
    const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.035,8,72),new THREE.MeshBasicMaterial({color:'#47dff4',transparent:true,opacity:.62}));
    ring.rotation.x=Math.PI/2; ring.position.set(0,y,0);
    ring.userData.popMotion={type:'pressure',delay,baseY:y}; group.add(ring); return ring;
  };
  if (preset === 'popcorn-hook') {
    addKitchenSet(false);
    addWoodBoard(0,.50,.0);
    addCuttingBoardKernels();
    const hero=addPopKernel(0,1.93,.05,1.72,{type:'shake'});
    hero.rotation.set(-.08,.1,.14);
    addPopcornFlake(.08,2.95,-.02,1.62,{type:'emerge',delay:2.12,duration:.62});
    for(let i=0;i<6;i++){
      const a=i*2.399,r=.85+(i%3)*.28;
      addPopcornFlake(Math.cos(a)*r,2.55+Math.sin(a)*.62,Math.sin(a)*.7,.48+(i%2)*.12,
        {type:'fly',delay:2.26+(i%4)*.07,duration:.76,dx:Math.cos(a)*.72,dy:.36+(i%3)*.12,dz:Math.sin(a)*.58,spin:(i%2?1:-1)*1.5});
    }
    cameraBase.x=.55;cameraBase.y=5.1;cameraBase.z=15.4;
    cameraTarget.x=0;cameraTarget.y=2.05;cameraTarget.z=0;
  } else if (preset === 'popcorn-inside') {
    addKitchenSet(false);
    addWoodBoard(0,.50,.0);
    const shellL=addPopShellHalf(-1,-.06,2.7,.12);
    const shellR=addPopShellHalf(1,.06,2.7,.12);
    shellL.scale.set(.76,.52,.48);shellR.scale.set(.76,.52,.48);
    const endosperm=attachMesh(new THREE.Mesh(new THREE.SphereGeometry(.48,48,32),physical('#fff0cf',.82)));
    endosperm.scale.set(1.02,.82,.74);endosperm.position.set(0,2.72,.22);
    const moisture=attachMesh(new THREE.Mesh(new THREE.SphereGeometry(.29,36,26),new THREE.MeshPhysicalMaterial({color:'#46cce7',roughness:.14,metalness:.01,clearcoat:.9,clearcoatRoughness:.08,transparent:true,opacity:.84,emissive:'#087d9b',emissiveIntensity:.09})));
    moisture.scale.set(1,.78,.62);moisture.position.set(0,2.68,.62);
    for(let i=0;i<11;i++){
      const a=i*Math.PI*2/11;
      const drop=addPopDrop(Math.cos(a)*(.44+(i%3)*.1),2.55+Math.sin(a)*(.34+(i%2)*.12),1.02+(i%2)*.04,i*.3);
      drop.scale.setScalar(.72+(i%3)*.12);
    }
    for(let i=0;i<5;i++)addSteamPuff(-.9+i*.45,3.68+(i%2)*.2,.1,i*.65,.38);
    cameraBase.x=.4;cameraBase.y=4.9;cameraBase.z=11.5;
    cameraTarget.x=0;cameraTarget.y=2.62;cameraTarget.z=.12;
  } else if (preset === 'popcorn-pressure') {
    addKitchenSet(true);
    addGlassSaucepan();
    addPopKernel(0,1.30,.15,.78,{type:'shake'});
    for(let i=0;i<7;i++){
      const a=i*2.399;
      addPopDrop(Math.cos(a)*(.56+(i%3)*.14),1.35+(i%3)*.24,.52+Math.sin(a)*.5,i*.7);
    }
    addPressureRing(.92,1.35,.1);addPressureRing(1.24,1.58,.62);addPressureRing(1.55,1.78,1.12);
    for(let i=0;i<12;i++)addSteamPuff(-1.05+i*.19,3.15+(i%4)*.23,.12+(i%3)*.16,i*.54,.34+(i%3)*.1);
    for(let i=0;i<7;i++){
      const bubble=attachMesh(new THREE.Mesh(new THREE.SphereGeometry(.07+(i%3)*.025,20,14),physical('#c3f3f7',.12,.02,{transparent:true,opacity:.56,clearcoat:1})));
      bubble.position.set(Math.sin(i*2.1)*.68,1.1+(i%3)*.42,.25+Math.cos(i*1.6)*.48);
      bubble.userData.popMotion={type:'bubble',baseX:bubble.position.x,baseY:bubble.position.y,baseZ:bubble.position.z,phase:i*.6};
    }
    cameraBase.x=.6;cameraBase.y=5.7;cameraBase.z=14.2;
    cameraTarget.x=0;cameraTarget.y=1.95;cameraTarget.z=.08;
  } else if (preset === 'popcorn-burst') {
    addKitchenSet(true);
    addGlassSaucepan();
    const shellL=addPopShellHalf(-1,-.12,2.7,.28);
    const shellR=addPopShellHalf(1,.12,2.7,.28);
    shellL.scale.set(.76,.52,.48);shellR.scale.set(.76,.52,.48);
    addPopcornFlake(0,2.82,.72,.74,{type:'emerge',delay:.22,duration:.58});
    for(let i=0;i<13;i++){
      const a=i*2.399,r=.72+(i%4)*.22;
      addPopcornFlake(Math.cos(a)*r,2.65+Math.sin(a)*r*.55,.3+Math.sin(a)*r*.42,.30+(i%3)*.045,
        {type:'fly',delay:.42+(i%6)*.075,duration:1.25,dx:Math.cos(a)*(.72+(i%3)*.12),dy:.62+(i%4)*.10,dz:Math.sin(a)*.72,spin:(i%2?1:-1)*1.4});
    }
    for(let i=0;i<12;i++){
      const a=i*2.399,r=1.3+(i%4)*.28;
      const shard=attachMesh(new THREE.Mesh(new THREE.TetrahedronGeometry(.16+(i%3)*.035,1),physical(i%2?'#dca13e':'#edb64d',.52)));
      shard.position.set(Math.cos(a)*r,2.65+Math.sin(i*1.7)*r*.48,.35+Math.sin(a)*r*.5);
      shard.userData.popMotion={type:'fly',baseX:shard.position.x,baseY:shard.position.y,baseZ:shard.position.z,baseScale:1,delay:.18+(i%5)*.06,duration:1.05,dx:Math.cos(a)*1.7,dy:.6+(i%3)*.2,dz:Math.sin(a)*1.4,spin:2.5};
    }
    for(let i=0;i<9;i++)addSteamPuff(-1.2+i*.3,3.5+(i%3)*.25,.15,i*.6,.38);
    cameraBase.x=.7;cameraBase.y=6.0;cameraBase.z=14.4;
    cameraTarget.x=0;cameraTarget.y=2.55;cameraTarget.z=.1;
  } else if (preset === 'popcorn-finale') {
    addKitchenSet(false);
    addCinemaBucket();
    cameraBase.x=1.9;cameraBase.y=4.05;cameraBase.z=12.8;
    cameraTarget.x=0;cameraTarget.y=1.72;cameraTarget.z=0;
  } else if (preset === 'hook-world') {
    addBrightTerrain(7, 9, 2);
    addAvatar(-1.5, 3.5, '#ff6b35', '#263b83', '#f1bd93', 1.08, '#56362d');
    const diamond = makeCube(2.65, 3.2, 1.5, '#25f1dc', [1.15,1.15,1.15], { float: .4, emissive: '#12b9d6', metalness: .28 });
    diamond.rotation.y = .5;
    for (const [x,y,z,c] of [[-3,3,1,'#ffcf35'],[4,2,-2,'#ff4f82'],[1,4,-5,'#9b65ff'],[-4,2,-4,'#25d9e7']]) {
      makeCube(x,y,z,c,[.72,.72,.72],{float:x*.3,emissive:c});
    }
    addSkyAndClouds(false);
    cameraBase.x = 10; cameraBase.y = 8.8; cameraBase.z = 16;
    cameraTarget.x = 0; cameraTarget.y = 2.25; cameraTarget.z = 0;
  } else if (preset === 'dev-workbench') {
    makePlane('#ff9a42', 42, 42, -1.5);
    makeCube(0,.1,0,'#a64f2e',[9,.5,5.5]);
    makeCube(0,2.4,-1.65,'#253e62',[6.2,4.2,.65]);
    makeCube(0,2.42,-1.28,'#132d46',[5.72,3.64,.08],{emissive:'#0c5b70'});
    makeTextPanel(0,2.42,-1.22,5.3,3.25,['CAVE GAME','MAY · 2009'],{background:'#4ae05b',ink:'#173d2a'});
    makeCube(0,.55,.65,'#314b69',[4.8,.18,1.55]);
    for (let i=0;i<14;i++) makeCube(-2.0+(i%7)*.66,.72+Math.floor(i/7)*.22,.36,['#d8e5ef','#25d9e7','#ffd93d'][i%3],[.48,.07,.22]);
    addAvatar(-3.1,.5,'#24b8c7','#263b83','#f0b98c',.95,'#4a2b23');
    for (const [x,z,c] of [[-5,-3,'#ff4f82'],[4,-3,'#27d9e7'],[5,3,'#ffd93d']]) makeCube(x,.6,z,c,[.55,.55,.55],{float:x*.3,emissive:c});
    cameraBase.x = 8.5; cameraBase.y = 6.8; cameraBase.z = 12.7;
    cameraTarget.x = 0; cameraTarget.y = 1.7; cameraTarget.z = -.6;
  } else if (preset === 'prototype-blocks') {
    makePlane('#40bfe9', 40, 42, -.8);
    for (let x=-5;x<=5;x++) for (let z=-6;z<=5;z++) {
      const top = (x + z) % 3 === 0;
      makeCube(x,0,z,top?'#57d64c':'#82898e',[.98,.96,.98]);
    }
    for (const [x,y,z,c] of [[-2,1,0,'#57d64c'],[-1,1,0,'#82898e'],[0,1,0,'#57d64c'],[1,1,0,'#82898e'],[2,1,0,'#57d64c'],[0,2,0,'#57d64c'],[1,2,0,'#82898e'],[-1,2,0,'#82898e']]) {
      makeCube(x,y,z,c,[.98,.98,.98],{float:y>1?x*.2:undefined});
    }
    addAvatar(-2.4,3.2,'#ff8e3c','#3d4b8e','#e9b38a',1,'#5a3527');
    for (const [x,y,z,c] of [[2,3,-2,'#57d64c'],[3,4,-2,'#82898e'],[4,3,-1,'#57d64c']]) makeCube(x,y,z,c,[.9,.9,.9],{float:x*.6});
    cameraBase.x = 8.8; cameraBase.y = 6.8; cameraBase.z = 12.5;
    cameraTarget.x = 0; cameraTarget.y = 1.4; cameraTarget.z = 0;
  } else if (preset === 'block-break') {
    makePlane('#29aee2', 40, 40, -.8);
    for (let x=-4;x<=4;x++) for (let y=0;y<=4;y++) {
      makeCube(x,y,-3, (x+y)%4===0?'#a5a9ad':'#747f87',[.98,.98,.98]);
    }
    makeCube(0,2.2,-1.6,'#ffd43b',[1.15,1.15,1.15],{emissive:'#ff9f1c'});
    for (let i=0;i<16;i++) {
      const angle=i*2.399, r=1.1+(i%4)*.35;
      makeCube(Math.cos(angle)*r,2.3+Math.sin(i*1.5)*1.4,-1.6+Math.sin(angle)*r,['#ffd43b','#ff6b35','#e3e8ed'][i%3],[.26,.26,.26],{float:i*.3,emissive:'#ff9f1c'});
    }
    const arm=makeCube(2.5,1.0,2.9,'#d99a72',[.46,.52,.5]); arm.rotation.z=-.35;
    const handle=makeCube(1.9,1.65,2.2,'#925f36',[.2,2.0,.2]); handle.rotation.z=-.55;
    const head=makeCube(1.3,2.35,2.1,'#d8e6eb',[1.25,.28,.35],{metalness:.55,roughness:.3}); head.rotation.z=-.18;
    addAvatar(-2.7,3.2,'#ff7a3d','#283b7d','#f2bf91',.95,'#52322a');
    cameraBase.x = 7.5; cameraBase.y = 5.1; cameraBase.z = 10.5;
    cameraTarget.x = 0; cameraTarget.y = 2.1; cameraTarget.z = -.8;
  } else if (preset === 'mining-cave') {
    makePlane('#17214c', 42, 44, -.75);
    for (let i=0;i<13;i++) {
      const x=-8+i*1.35, h=4.6+Math.sin(i*1.2)*1.4;
      makeCube(x,h/2,-4,'#39456f',[1.45,h,1.8]);
      makeCube(x,h+.1,-4,'#6678a7',[1.55,.28,1.9]);
    }
    for (let i=0;i<10;i++) {
      const x=-6+i*1.25;
      makeCube(x,1.2,1.3,'#2c3761',[.9,2.4,1.2]);
      makeCube(x,2.45,1.3,'#7d5b8d',[.96,.22,1.25]);
    }
    for (const [x,y,z,c] of [[-5,2,-1,'#ffb52e'],[-2,1.7,-2,'#36e9d1'],[2,2.7,-2,'#ff55a4'],[5,1.8,-1,'#ffd43b'],[0,3.2,-5,'#36e9d1']]) {
      makeSphere(x,y,z,.42,c,c);
      makeCube(x,y-.55,z,c,[.34,.42,.34],{emissive:c});
    }
    addAvatar(0,4,'#2ad2ce','#334a83','#dca77c',.94,'#3c2c36');
    for (const [x,z] of [[-6,4],[6,4]]) {
      makeCube(x,.45,z,'#e9a23b',[1.2,.55,1.5]);
      makeCube(x,1.05,z,'#d2e2ea',[.1,.1,.1],{emissive:'#ffb52e'});
    }
    cameraBase.x = 9.5; cameraBase.y = 6.4; cameraBase.z = 13.6;
    cameraTarget.x = 0; cameraTarget.y = 1.8; cameraTarget.z = -1.2;
  } else if (preset === 'world-growth') {
    addBrightTerrain(9, 10, 5);
    for (let x=-9;x<=9;x+=3) {
      makeCube(x,2.8,-9,'#7a8c9a',[2.6,5.6,2.4]);
      makeCube(x,5.8,-9,'#55d94c',[2.8,.7,2.6]);
      makeCube(x,1.25,-8.3,'#7f5438',[2.7,2.0,2.3]);
    }
    for (let z=-5;z<=7;z++) makeCube(6.8,.03,z,'#22bfe9',[1.1,.09,1],{roughness:.25,metalness:.08});
    for (let i=0;i<18;i++) makeCube(-7+(i%6)*2,5+Math.sin(i)*1.2,-3+Math.floor(i/6)*4,['#ff4f82','#ffd93d','#25d9e7'][i%3],[.35,.35,.35],{float:i*.4,emissive:['#ff4f82','#ffd93d','#25d9e7'][i%3]});
    addSkyAndClouds(false);
    cameraBase.x = 11; cameraBase.y = 10; cameraBase.z = 18;
    cameraTarget.x = 0; cameraTarget.y = 2.4; cameraTarget.z = -1;
  } else if (preset === 'crafting-workshop') {
    makePlane('#ffac47', 42, 42, -.9);
    makeCube(0,.1,0,'#9c572e',[8,.5,6]);
    makeCube(0,.5,-.7,'#b8793f',[4.3,.45,3.8]);
    for (let x=-1;x<=1;x++) for(let z=-1;z<=1;z++) makeCube(x*.82,1.02,-.7+z*.82,(x+z)%2?'#f1c16b':'#75452c',[.7,.08,.7]);
    for (const [x,y,z,c] of [[-3,1.7,-1,'#a66a3d'],[-2,2.3,-1,'#7a8d9b'],[2,1.7,-1,'#8a5837'],[3,2.3,-1,'#35d5ec']]) makeCube(x,y,z,c,[.78,.78,.78],{float:x*.25});
    const handle=makeCube(0,3.0,-.6,'#80502e',[.22,2.0,.22]); handle.rotation.z=.72;
    const blade=makeCube(.7,3.6,-.6,'#bde8ef',[1.4,.3,.3],{metalness:.4,emissive:'#27c9e2'}); blade.rotation.z=.38;
    addConfetti(18,5,4.8);
    cameraBase.x = 9; cameraBase.y = 7.1; cameraBase.z = 12.8;
    cameraTarget.x = 0; cameraTarget.y = 1.8; cameraTarget.z = -.5;
  } else if (preset === 'survival-night') {
    makePlane('#30205d', 44, 46, -.8);
    for (let x=-8;x<=8;x+=2) for(let z=-8;z<=5;z+=2) {
      const h=1+Math.floor((Math.sin(x*1.3)+Math.cos(z*.8)+2)*.5);
      for(let y=0;y<h;y++) makeCube(x,y*.9,z,y===h-1?'#38a94b':'#6b4a3b');
    }
    makeSphere(-6,10,-12,2.2,'#e4dfff','#a58cff');
    for (const [x,z] of [[-5,-1],[5,-4],[-6,4],[6,3]]) {
      makeCube(x,1.0,z,'#7a5133',[.25,2,.25]);
      makeSphere(x,2.25,z,.38,'#ff9c36','#ff5f1f');
      makeCube(x,1.7,z,'#ffbd43',[.2,.45,.2],{emissive:'#ff7c27'});
    }
    addAvatar(0,3,'#ff7a38','#263b84','#efb98b',1.08,'#4b2923');
    for (const [x,z,c] of [[-3,-4,'#4bdb79'],[4,-6,'#b85cff'],[5,1,'#57e1d1']]) {
      makeCube(x,1.2,z,c,[.95,2.1,.95]);
      makeCube(x,2.65,z,'#1a1b37',[1.0,.75,1.0]);
      makeCube(x-0.22,2.75,z+.51,'#ffdc42',[.12,.14,.12],{emissive:'#ffdc42'});
      makeCube(x+0.22,2.75,z+.51,'#ffdc42',[.12,.14,.12],{emissive:'#ffdc42'});
    }
    cameraBase.x = 9; cameraBase.y = 7.0; cameraBase.z = 14.5;
    cameraTarget.x = 0; cameraTarget.y = 1.9; cameraTarget.z = -1;
  } else if (preset === 'community-build') {
    addBrightTerrain(8,9,7);
    addAvatar(-4,2,'#ff4f82','#353c8b','#e8b08d',.95,'#392b2b');
    addAvatar(3,2,'#25d9e7','#394d88','#d9a278',.95,'#413029');
    addAvatar(-1,5,'#ffd43b','#6542a1','#f0bd93',.95,'#553629');
    addAvatar(4,-3,'#7b65ff','#244b71','#c88e69',.95,'#34252b');
    for (let x=-2;x<=2;x++) for(let y=0;y<5;y++) makeCube(x,y,-4,y===4?'#ffb43a':'#d06a39',[.95,.95,.95]);
    for (const [x,y,z,c] of [[-4,2,-4,'#27d8e9'],[4,3,-4,'#ff4f82'],[0,5,-4,'#ffd43b'],[-5,4,2,'#8c65ff'],[5,4,2,'#35db59']]) makeCube(x,y,z,c,[.85,.85,.85],{float:x*.2,emissive:c});
    addConfetti(48,10,7);
    cameraBase.x = 12; cameraBase.y = 9; cameraBase.z = 18;
    cameraTarget.x = 0; cameraTarget.y = 2.2; cameraTarget.z = 0;
  } else if (preset === 'mojang-studio') {
    makePlane('#ff8e49', 44, 42, -1.1);
    makeCube(0,.1,-1,'#8a4a2d',[10,.55,5]);
    for (let i=0;i<3;i++) {
      const x=-3.6+i*3.6;
      makeCube(x,2.2,-2.3,'#2d3f68',[2.3,2.4,.4]);
      makeCube(x,2.2,-2.05,'#39d64f',[2.0,2.0,.06],{emissive:'#1d7b42'});
      for(let j=0;j<4;j++) makeCube(x-0.7+j*.45, .55, -.3,'#c8d9e1',[.32,.08,.23]);
      addAvatar(x,2.1,['#25d9e7','#ff4f82','#ffd43b'][i],'#283c75','#e7b18a',.82,'#422c24');
    }
    for(let i=0;i<15;i++) makeCube(-6+i*.85,4.5+Math.sin(i)*.35,-5,['#ff4f82','#ffd93d','#25d9e7'][i%3],[.35,.35,.35],{float:i*.3,emissive:['#ff4f82','#ffd93d','#25d9e7'][i%3]});
    cameraBase.x = 10; cameraBase.y = 7.6; cameraBase.z = 15.5;
    cameraTarget.x = 0; cameraTarget.y = 1.9; cameraTarget.z = -1.7;
  } else if (preset === 'release-gate') {
    addBrightTerrain(8,9,9);
    const portal = new THREE.Mesh(new THREE.TorusGeometry(3.4,.36,14,64),material('#ffcf3b',.28,.5,'#ff8c24'));
    portal.position.set(0,4.0,-5.2); group.add(portal);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(3.0,48),new THREE.MeshBasicMaterial({color:'#37d7f1'}));
    inner.position.set(0,4.0,-5.32); group.add(inner);
    for(let i=0;i<24;i++) {
      const a=i*Math.PI/12;
      makeCube(Math.cos(a)*3.4,4+Math.sin(a)*3.4,-5.0,['#ffd43b','#ff4f82','#25d9e7','#9b65ff'][i%4],[.28,.28,.28],{float:i*.18,emissive:['#ffd43b','#ff4f82','#25d9e7','#9b65ff'][i%4]});
    }
    addAvatar(-1.5,2,'#ff773b','#2e3b83','#f1bd91',1,'#4b2f29');
    addAvatar(1.6,2,'#25d9e7','#3a4284','#d9a278',1,'#392923');
    addConfetti(52,10,8);
    cameraBase.x = 10.5; cameraBase.y = 9; cameraBase.z = 18;
    cameraTarget.x = 0; cameraTarget.y = 3.0; cameraTarget.z = -2;
  } else if (preset === 'creative-finale') {
    addBrightTerrain(10,11,12);
    for (let x=-10;x<=10;x+=4) {
      const h=3+Math.abs(Math.sin(x*1.2))*3;
      makeCube(x,h/2,-10,'#7b91a0',[3.4,h,2.8]);
      makeCube(x,h+.05,-10,'#59df4a',[3.5,.25,2.9]);
    }
    for(let z=-7;z<=8;z++) makeCube(7,.05,z,'#20c9f0',[1.2,.1,1],{roughness:.22});
    addTree(-7,1,'#8a4c2c','#31c84d',1.5);
    addTree(6,-5,'#8a4c2c','#37d44a',1.4);
    addAvatar(-2,4,'#ff6b35','#2d3e86','#f1be95',1.2,'#4d2e26');
    addAvatar(2,4,'#25d9e7','#463782','#db9f7c',1.2,'#3a2927');
    const cube = makeCube(0,5,-2,'#26f0d0',[1.45,1.45,1.45],{float:.2,emissive:'#13b7d7',metalness:.24});
    cube.rotation.y=.5;
    addConfetti(60,12,9);
    addSkyAndClouds(true);
    cameraBase.x = 14; cameraBase.y = 12; cameraBase.z = 22;
    cameraTarget.x = 0; cameraTarget.y = 2.6; cameraTarget.z = -1;
  } else if (preset === 'prototype-desk') {
    makePlane('#111a29', 42, 42, -1.5);
    makeCube(0, .2, 0, '#624b3b', [8.2, .42, 4.8]);
    for (const x of [-3.45, 3.45]) for (const z of [-1.8, 1.8]) makeCube(x, -1.0, z, '#3c3029', [.38, 2.2, .38]);
    // A chunky early desktop monitor with a tiny world inside its screen.
    makeCube(0, 2.05, -1.0, '#252d3d', [4.9, 3.2, .42], { metalness: .18 });
    makeCube(0, 2.06, -.765, '#111b28', [4.48, 2.78, .045], { roughness: .3, emissive: '#172d43' });
    makeCube(0, .2, -.9, '#343e4d', [1.45, .45, 1.1]);
    makeCube(0, -.05, -.8, '#1e2938', [2.3, .13, .65]);
    for (let i = 0; i < 12; i++) makeCube(-1.45 + (i % 6) * .58, .48, .45 + Math.floor(i / 6) * .33, '#9aa6ac', [.42, .08, .2]);
    for (let x = -2; x <= 2; x++) {
      const h = 0.35 + Math.abs(Math.sin(x * 1.7)) * .75;
      makeCube(x * .72, 1.1 + h / 2, -1.18, x % 2 ? '#718b69' : '#947d60', [.68, h, .62]);
    }
    makeCube(-2.1, 1.6, -1.18, '#7b5c43', [.65, .5, .62]);
    makeCube(2.1, 1.45, -1.18, '#536d5b', [.65, .55, .62]);
    makeCube(0, 3.9, -1.0, '#596c80', [.62, .06, .08], { emissive: '#70d7c4' });
    // A few paper notes make the prototype feel like a real workbench.
    makeCube(-3.0, .46, 1.0, '#d0c39e', [1.2, .035, .75]);
    makeCube(2.85, .47, 1.15, '#d0c39e', [.9, .035, .65]);
    cameraBase.x = 8.5; cameraBase.y = 7.6; cameraBase.z = 12.5;
    cameraTarget.x = 0; cameraTarget.y = 1.5; cameraTarget.z = -.1;
  } else if (preset === 'influence-archive') {
    makePlane('#202638', 38, 38, -.6);
    const centers = [-4.0, 0, 4.0];
    const colors = ['#8d785d', '#6f8d75', '#8f6f58'];
    centers.forEach((cx, index) => {
      makeCube(cx, -.1, -1, '#4b5360', [2.8, .7, 2.8]);
      makeCube(cx, .34, -1, '#a3a9a5', [2.3, .16, 2.3]);
      if (index === 0) {
        for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) {
          const h = 1.0 + ((x + z + 3) % 3) * .55;
          makeCube(cx + x * .62, 1.0 + h / 2, -1 + z * .62, colors[index], [.58, h, .58]);
        }
      } else if (index === 1) {
        for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) {
          makeCube(cx + x * .62, .88, -1 + z * .62, colors[index], [.58, 1.0 + ((x * z + 2) % 2) * .5, .58]);
          makeCube(cx + x * .62, 1.8 + Math.abs(x + z) * .15, -1 + z * .62, '#b0a27d', [.5, .12, .5]);
        }
      } else {
        makeCube(cx, .9, -1, '#604b44', [1.35, 1.25, 1.35]);
        for (let i = 0; i < 8; i++) {
          const angle = i * Math.PI / 4;
          makeCube(cx + Math.cos(angle) * 1.05, .55, -1 + Math.sin(angle) * 1.05, '#9c785d', [.5, .75, .5]);
        }
        makeCube(cx, 2.1, -1, '#d2a56b', [.6, .12, .6], { emissive: '#d2a56b' });
      }
    });
    cameraBase.x = 10.5; cameraBase.y = 8.5; cameraBase.z = 16.8;
    cameraTarget.x = 0; cameraTarget.y = 1.2; cameraTarget.z = -1;
  } else if (preset === 'calendar') {
    makePlane('#33404a', 40, 40, -1.1);
    makeCube(0, .0, 0, '#765b43', [8.5, .42, 5.2]);
    makeCube(0, 2.3, -1.35, '#3e4b58', [4.6, 4.8, .42]);
    makeCube(0, 2.45, -1.1, '#eee7d5', [4.15, 4.2, .12]);
    makeCube(0, 4.65, -1.0, '#a94f45', [4.3, .42, .22]);
    for (let x=-1.4;x<=1.4;x+=.7) makeCube(x,4.95,-1.0,'#c6cbd0',[.16,.42,.16]);
    makeTextPanel(0,2.45,-1.025,3.9,3.9,['18','NOVIEMBRE','2011'],{background:'#eee7d5',ink:'#283644'});
    for(let row=0;row<2;row++) for(let col=0;col<7;col++) makeCube(-1.55+col*.5,.55+row*.38,-.3,'#b8c3c7',[.22,.12,.06]);
    cameraBase.x=7.8;cameraBase.y=7.4;cameraBase.z=12.5;cameraTarget.x=0;cameraTarget.y=2.1;cameraTarget.z=-.8;
  } else if (preset === 'desktop-computer') {
    makePlane('#182638',42,42,-1.4);
    makeCube(0,.1,0,'#694b37',[9,.38,5.4]);
    makeCube(0,2.7,-1.2,'#273343',[5.7,4.0,.55],{metalness:.22});
    makeCube(0,2.7,-.89,'#101d2b',[5.15,3.4,.08],{emissive:'#18364b'});
    makeTextPanel(0,2.7,-.82,4.8,3.0,['CAVE GAME','PROTOTYPE'],{background:'#172b37',ink:'#9fe0b5'});
    makeCube(3.6,1.5,-1.0,'#3c4855',[1.4,2.5,1.5]);
    makeCube(3.6,2.0,-.2,'#596c78',[.8,.16,.08]);
    makeCube(0,.42,.7,'#303b48',[4.5,.16,1.5]);
    for(let i=0;i<28;i++) makeCube(-1.95+(i%14)*.3,.56+Math.floor(i/14)*.24,.35,'#aeb8b8',[.23,.08,.18]);
    makeCube(0,1.9,-1.0,'#6f8292',[.42,.22,.18],{emissive:'#70d7c4'});
    cameraBase.x=9;cameraBase.y=7.2;cameraBase.z=13;cameraTarget.x=0;cameraTarget.y=1.9;cameraTarget.z=-.5;
  } else if (preset === 'dwarf-fortress') {
    makePlane('#373b39',42,42,-.65);
    for(let x=-8;x<=8;x++) for(let z=-8;z<=5;z++) {
      const h=2+Math.floor((Math.sin(x*1.1)+Math.cos(z*.8)+2)*.9);
      for(let y=0;y<h;y++) makeCube(x*1.02,y*.92,z*1.02,y===h-1?'#85877a':'#555b5c');
    }
    for(let x=-3;x<=3;x++) for(let y=0;y<4;y++) makeCube(x,3.6+y*.9,-3,'#777b76',[.92,.86,.92]);
    makeCube(0,5.1,-3,'#a7a99a',[2.0,.25,1.1]);
    for(const [x,z] of [[-5,-2],[5,-4],[-4,3],[4,2]]) {
      makeCube(x,2,z,'#735640',[.32,3.8,.32]);
      makeSphere(x,4.1,z,.42,'#ffb45c','#ff7b2d');
    }
    cameraBase.x=10;cameraBase.y=10;cameraBase.z=17;cameraTarget.x=0;cameraTarget.y=2.8;cameraTarget.z=-2;
  } else if (preset === 'rollercoaster') {
    makePlane('#47734f',44,44,-.8); addSkyAndClouds(false);
    addVoxelHills(6,8,.4);
    const points=[];
    for(let i=0;i<22;i++) {
      const z=5-i*.72, x=Math.sin(i*.38)*3.2, y=1.4+Math.sin(i*.48)*1.35+Math.max(0,Math.sin(i*.18))*1.2;
      points.push([x,y,z]);
      makeCube(x,y-.7,z,'#6c5742',[.16,1.5,.16]);
      makeCube(x,y,z,'#b7bfc2',[.55,.13,.55],{metalness:.5});
    }
    for(let i=0;i<points.length-1;i++) {
      const a=points[i],b=points[i+1],mid=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
      const beam=new THREE.Mesh(new THREE.BoxGeometry(.18, .18, Math.hypot(b[0]-a[0],b[2]-a[2])),material('#aeb9bd',.35,.65));
      beam.position.set(...mid); beam.rotation.y=Math.atan2(b[0]-a[0],b[2]-a[2]); group.add(beam);
    }
    makeCube(points[8][0],points[8][1]+.48,points[8][2],'#e5b45f',[1.2,.45,1.5]);
    cameraBase.x=10;cameraBase.y=9;cameraBase.z=18;cameraTarget.x=0;cameraTarget.y=2.6;cameraTarget.z=-2;
  } else if (preset === 'dungeon-keeper') {
    makePlane('#17191f',42,42,-.8);
    for(let i=0;i<11;i++) {
      const x=-8+i*1.6, h=4+Math.sin(i*1.3)*1.4;
      makeCube(x,h/2,-5,'#3b3439',[1.5,h,1.4]);
      makeCube(x,h+.15,-5,'#4c3b3e',[1.7,.35,1.6]);
    }
    makeCube(0,1.1,-2,'#514044',[4.8,2.2,2.8]);
    makeCube(0,2.5,-2,'#70504c',[2.4,.65,1.5]);
    makeCube(0,3.3,-2,'#c18a48',[.35,1.2,.35],{emissive:'#d27a2c'});
    for(const [x,z] of [[-5,0],[5,0],[-4,-6],[4,-6]]) {
      makeCube(x,2,z,'#5c453d',[.35,4,.35]);
      makeSphere(x,4.2,z,.48,'#ff6b36','#ed4c20');
    }
    for(let i=0;i<8;i++) makeCube(-3.5+i, -.1, 3, '#b94f32',[.85,.12,.9],{emissive:'#9e291a'});
    cameraBase.x=10;cameraBase.y=8;cameraBase.z=16;cameraTarget.x=0;cameraTarget.y=1.8;cameraTarget.z=-2;
  } else if (preset === 'infiniminer') {
    makePlane('#53604b',44,44,-.7); addSkyAndClouds(false);
    addVoxelHills(6,8,.2);
    for(let x=-4;x<=4;x+=2) for(let z=-5;z<=3;z+=2) {
      makeCube(x,-.05,z,'#76634e',[1.8,.5,1.8]);
      if((x+z)%4===0) makeCube(x,.75,z,'#637c85',[.7,1.1,.7],{emissive:'#244a60'});
    }
    makeCube(2,1.2,4,'#3d6e8c',[.8,2.2,.8]);
    makeCube(1.2,2.2,3.7,'#aebbc0',[2.0,.24,.24],{metalness:.6});
    makeCube(0,2.9,3.4,'#7d8791',[.18,1.5,.18]);
    for(const [x,z] of [[-3,-3],[3,-4],[-5,1]]) makeCube(x,1.4,z,'#57b7cb',[.6,1.4,.6],{emissive:'#197b9d'});
    cameraBase.x=10;cameraBase.y=8.8;cameraBase.z=17;cameraTarget.x=0;cameraTarget.y=1.7;cameraTarget.z=-1;
  } else if (preset === 'first-person') {
    makePlane('#354438', 44, 48, -.55);
    // A block-built valley and a path leading toward the horizon.
    for (let z = -10; z <= 5; z++) {
      const width = 4 + Math.max(0, Math.floor((z + 10) / 4));
      for (let x = -width; x <= width; x++) {
        const edge = Math.abs(x) > width - 2;
        const h = edge ? 2 + Math.floor((Math.sin(x * 1.4 + z) + 1) * 1.1) : .18;
        for (let y = 0; y < Math.ceil(h); y++) makeCube(x * 1.02, y * 1.02, z * 1.02, edge ? (y === Math.ceil(h)-1 ? '#718c68' : '#76624f') : '#79634d');
      }
    }
    for (const [x, z] of [[-5, -4], [5, -6], [-6, 1], [6, 2]]) addTree(x, z, '#70513a', '#537b53', .9);
    // First-person blocky sleeve and a pickaxe silhouette in the foreground.
    makeCube(2.2, .45, 7.4, '#365d87', [1.0, .55, 1.0]);
    makeCube(1.75, .62, 6.7, '#c58d67', [.55, .38, .58]);
    makeCube(1.25, 1.1, 6.0, '#8a6346', [.18, 1.9, .18]);
    makeCube(1.55, 2.02, 5.9, '#b5bdc7', [1.25, .22, .22], { metalness: .55, roughness: .38 });
    cameraBase.x = 0; cameraBase.y = 3.4; cameraBase.z = 14;
    cameraTarget.x = 0; cameraTarget.y = 1.85; cameraTarget.z = -1;
  } else if (preset === 'release-sunset') {
    makePlane('#293b48', 44, 44, -.55);
    addVoxelHills(6, 7, .7);
    for (const [x, z] of [[-4, -4], [4, -2], [-5, 3], [3, 5]]) addTree(x, z, '#76533b', '#497b54', 1);
    const sunDisc = makeSphere(-1.8, 8.4, -9, 2.5, '#f1b36a', '#d88945');
    sunDisc.userData.float = .6;
    for (let i = 0; i < 10; i++) {
      makeCube(-7 + i * 1.45, 5.4 + Math.sin(i) * .22, -10, '#d9a574', [1.25, .035, .035], { emissive: '#a56c4b' });
    }
    // A little stream of blue blocks cuts through the landscape.
    for (let z = -5; z <= 6; z++) makeCube(5.2, -.03, z * 1.0, '#5c9aa6', [.95, .08, 1.0], { roughness: .32, metalness: .12 });
    cameraBase.x = 10.5; cameraBase.y = 9.4; cameraBase.z = 18;
    cameraTarget.x = 0; cameraTarget.y = 2; cameraTarget.z = -1;
  } else if (preset === 'isle-practice') {
    // Tropical training island: irregular shoreline, layered sand/grass terrain and a clear combat arena.
    scene.background = new THREE.Color('#63c4e9');
    scene.fog = new THREE.Fog('#63c4e9', 34, 92);

    // Clean blue-sky gradient, with restrained soft clouds to give the vertical frame depth.
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 8; skyCanvas.height = 512;
    const skyCtx = skyCanvas.getContext('2d');
    const skyGradient = skyCtx.createLinearGradient(0, 0, 0, 512);
    skyGradient.addColorStop(0, '#319bd8');
    skyGradient.addColorStop(.48, '#65c7ec');
    skyGradient.addColorStop(1, '#b8e8ed');
    skyCtx.fillStyle = skyGradient;
    skyCtx.fillRect(0, 0, 8, 512);
    const skyTexture = new THREE.CanvasTexture(skyCanvas);
    skyTexture.colorSpace = THREE.SRGBColorSpace;
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(82, 40, 28),
      new THREE.MeshBasicMaterial({ map: skyTexture, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    skyDome.renderOrder = -10;
    scene.add(skyDome);

    const addCloud = (x, y, z, scale = 1) => {
      const cloud = new THREE.Group();
      const cloudMat = new THREE.MeshStandardMaterial({ color: '#f1fbff', roughness: 1, transparent: true, opacity: .84 });
      for (const [dx, dy, dz, sx, sy, sz] of [
        [-1.0, 0, 0, 1.25, .42, .62],
        [0, .22, -.06, 1.35, .58, .75],
        [1.05, -.04, .04, 1.0, .40, .58]
      ]) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), cloudMat);
        puff.position.set(dx * scale, dy * scale, dz * scale);
        puff.scale.set(sx * scale, sy * scale, sz * scale);
        cloud.add(puff);
      }
      cloud.position.set(x, y, z);
      scene.add(cloud);
    };
    addCloud(-7.2, 9.2, -19, 1.0);
    addCloud(7.8, 10.8, -22, .82);
    addCloud(1.2, 12.4, -27, .68);

    const ocean = makePlane('#087f98', 110, 110, -1.88);
    ocean.material.color.set('#087f98');
    ocean.material.roughness = .28;
    ocean.material.metalness = .12;

    // Submerged rocky foundation gives the island a real shoreline instead of a flat disc.
    const islandBase = new THREE.Mesh(
      new THREE.CylinderGeometry(13.45, 12.25, 1.42, 112, 1, false),
      physical('#514d43', .94)
    );
    islandBase.position.y = -.78;
    group.add(islandBase);

    // Radial terrain mesh with a hand-shaped coastline and a grass-to-sand transition.
    const segments = 144;
    const terrainRings = [.13, .30, .48, .65, .77, .86, .93, 1];
    const positions = [0, .055, 0];
    const colors = [];
    const indices = [];
    const centerColor = new THREE.Color('#5f8e4d');
    colors.push(centerColor.r, centerColor.g, centerColor.b);
    const ringStarts = [];
    const grassDeep = new THREE.Color('#3d873d');
    const grassLight = new THREE.Color('#63a94a');
    const sandColor = new THREE.Color('#f0ce83');
    for (let ringIndex = 0; ringIndex < terrainRings.length; ringIndex++) {
      const radiusFactor = terrainRings[ringIndex];
      ringStarts.push(1 + ringIndex * segments);
      for (let i = 0; i < segments; i++) {
        const angle = i / segments * Math.PI * 2;
        const coastline = 1
          + .047 * Math.sin(angle * 3 + .5)
          + .026 * Math.sin(angle * 7 + 1.8)
          + .016 * Math.sin(angle * 11 - .7);
        const radius = 13.55 * radiusFactor * coastline;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const inland = Math.max(0, 1 - radiusFactor);
        const rolling = Math.sin(angle * 4 + .8) * .075 + Math.sin(angle * 9 - 1.1) * .035;
        const beachDrop = Math.max(0, radiusFactor - .84) * 1.02;
        const y = .045 + inland * .035 + rolling * radiusFactor - beachDrop;
        positions.push(x, y, z);

        let color;
        if (radiusFactor < .70) {
          color = grassDeep.clone().lerp(grassLight, .35 + .2 * Math.sin(angle * 5 + ringIndex));
        } else {
          const blend = Math.min(1, (radiusFactor - .70) / .22);
          color = grassLight.clone().lerp(sandColor, blend);
          if (radiusFactor > .93) color.lerp(new THREE.Color('#c6ae79'), .22);
        }
        const variation = 1 + .025 * Math.sin(angle * 13 + ringIndex * 2);
        colors.push(color.r * variation, color.g * variation, color.b * variation);
      }
    }
    for (let i = 0; i < segments; i++) {
      const next = (i + 1) % segments;
      indices.push(0, ringStarts[0] + next, ringStarts[0] + i);
    }
    for (let ring = 0; ring < terrainRings.length - 1; ring++) {
      const inner = ringStarts[ring];
      const outer = ringStarts[ring + 1];
      for (let i = 0; i < segments; i++) {
        const next = (i + 1) % segments;
        const a = inner + i, b = inner + next, c = outer + next, d = outer + i;
        indices.push(a, b, d, d, b, c);
      }
    }
    const terrainGeometry = new THREE.BufferGeometry();
    terrainGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    terrainGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    terrainGeometry.setIndex(indices);
    terrainGeometry.computeVertexNormals();
    const terrain = new THREE.Mesh(terrainGeometry, new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: .98, metalness: 0
    }));
    terrain.receiveShadow = true;
    terrain.castShadow = true;
    group.add(terrain);

    // A soft foam line and shallow turquoise wave bands break up the ocean surface.
    const foam = new THREE.Mesh(
      new THREE.TorusGeometry(14.05, .105, 8, 160),
      new THREE.MeshBasicMaterial({ color: '#e4fff2', transparent: true, opacity: .62 })
    );
    foam.rotation.x = -Math.PI / 2;
    foam.position.y = -1.60;
    group.add(foam);
    for (let i = 0; i < 4; i++) {
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(15.0 + i * 1.45, .026, 6, 144),
        new THREE.MeshBasicMaterial({ color: i % 2 ? '#5cb4bd' : '#9bd8d0', transparent: true, opacity: .27 - i * .035 })
      );
      wave.rotation.x = -Math.PI / 2;
      wave.position.y = -1.74 + i * .008;
      group.add(wave);
    }

    // A distant rocky headland adds a natural horizon without competing with the fighters.
    const headlandMaterial = physical('#416d62', .96);
    const headlandFaces = [
      [-10.0,.35,-13.5,3.6,2.5,2.7],
      [-6.2,.18,-15.0,3.0,3.2,2.1],
      [7.0,.22,-14.2,3.3,2.7,2.5],
      [10.3,.12,-12.7,2.7,2.0,2.4]
    ];
    headlandFaces.forEach(([x,y,z,sx,sy,sz], index) => {
      const cliff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 1), headlandMaterial);
      cliff.position.set(x,y,z);
      cliff.scale.set(sx,sy,sz);
      cliff.rotation.y = index * .72;
      cliff.castShadow = true;
      cliff.receiveShadow = true;
      group.add(cliff);
      const greenCap = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.05, 1),
        physical(index % 2 ? '#347d49' : '#438b4d', .94)
      );
      greenCap.position.set(x + .1, y + sy * .58, z + .08);
      greenCap.scale.set(sx * .78, .72, sz * .8);
      group.add(greenCap);
    });

    // A few broad tropical shrubs create a layered backdrop around the training ground.
    const shrubMaterials = [
      physical('#287b43', .94),
      physical('#378d48', .96),
      physical('#4b9b4f', .96)
    ];
    const addShrub = (x,z,size=1) => {
      const shrub = new THREE.Group();
      for (const [dx,dy,dz,sx,sy,sz] of [
        [-.48,.48,0,.78,.67,.72],
        [.18,.56,-.12,.88,.82,.78],
        [.72,.38,.08,.62,.58,.66]
      ]) {
        const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(.68,1),shrubMaterials[Math.floor((dx+1)*2)%shrubMaterials.length]);
        crown.position.set(dx*size,dy*size,dz*size);
        crown.scale.set(sx*size,sy*size,sz*size);
        crown.castShadow = true;
        shrub.add(crown);
      }
      shrub.position.set(x,0,z);
      group.add(shrub);
      if (size > 1.05) {
        for (let i=0;i<3;i++) {
          const flower = new THREE.Mesh(new THREE.SphereGeometry(.075,10,8),physical(i%2?'#f4d46f':'#ef9d7e',.8));
          flower.position.set(x + (i-1)*.35*size, .94*size, z + .12*size);
          group.add(flower);
        }
      }
    };
    addShrub(-5.5,-3.5,1.14);
    addShrub(5.3,-4.7,1.18);
    addShrub(-6.4,4.1,1.08);
    addShrub(6.1,3.8,1.05);

    // The sandy trail leads from the beach into the training clearing.
    const pathPoints = [
      new THREE.Vector3(-1.6, .005, 13.0),
      new THREE.Vector3(-1.0, .025, 10.4),
      new THREE.Vector3(-.35, .035, 7.8),
      new THREE.Vector3(0, .035, 5.5)
    ];
    const pathCurve = new THREE.CatmullRomCurve3(pathPoints);
    const path = new THREE.Mesh(
      new THREE.TubeGeometry(pathCurve, 44, .56, 10, false),
      physical('#c4a879', .98)
    );
    path.castShadow = false;
    group.add(path);
    const pathEdge = new THREE.Mesh(
      new THREE.TubeGeometry(pathCurve, 44, .035, 6, false),
      physical('#e1c99b', .94)
    );
    pathEdge.position.y = .04;
    pathEdge.castShadow = false;
    group.add(pathEdge);

    // Arena: worn earth, a low stone perimeter and subtle training markings.
    const arena = new THREE.Mesh(
      new THREE.CircleGeometry(5.72, 96),
      physical('#a08a58', .98)
    );
    arena.rotation.x = -Math.PI / 2;
    arena.position.set(0, .065, .22);
    group.add(arena);
    const arenaTrim = new THREE.Mesh(
      new THREE.TorusGeometry(5.78, .13, 8, 96),
      physical('#a3a07d', .92)
    );
    arenaTrim.rotation.x = -Math.PI / 2;
    arenaTrim.position.set(0, .075, .22);
    group.add(arenaTrim);
    for (let i = 0; i < 20; i++) {
      const angle = i / 20 * Math.PI * 2;
      const radius = 5.95 + .12 * Math.sin(i * 2.3);
      const stone = new THREE.Mesh(
        new THREE.DodecahedronGeometry(.20 + (i % 3) * .035, 0),
        physical(i % 2 ? '#898b77' : '#aaa184', .94)
      );
      stone.position.set(Math.cos(angle) * radius, .14, .22 + Math.sin(angle) * radius);
      stone.scale.set(1.25, .58, .92);
      group.add(stone);
    }

    // Layered tropical palms. Curved trunks and sculpted fan leaves replace the old lumpy tree crowns.
    const leafGeometry = (() => {
      const p = [], idx = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const width = .34 * Math.pow(Math.sin(Math.PI * t), .78) * (1 - .18 * t);
        const y = -2.48 * t + .40 * Math.sin(Math.PI * t);
        p.push(-width, y, 0, width, y, 0);
        if (i < steps) {
          const a = i * 2;
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    })();
    const leafMaterials = [
      physical('#16733d', .82, 0, { side: THREE.DoubleSide }),
      physical('#238b43', .84, 0, { side: THREE.DoubleSide }),
      physical('#3d9b49', .86, 0, { side: THREE.DoubleSide })
    ];
    const addPalm = (x, z, size, lean = 0) => {
      const trunkPoints = [
        new THREE.Vector3(x, .02, z),
        new THREE.Vector3(x + lean * .18, .95 * size, z),
        new THREE.Vector3(x + lean * .42, 2.05 * size, z + .05 * size),
        new THREE.Vector3(x + lean * .72, 3.12 * size, z + .12 * size),
        new THREE.Vector3(x + lean, 3.82 * size, z + .16 * size)
      ];
      const trunkCurve = new THREE.CatmullRomCurve3(trunkPoints);
      const trunkSegments = 9;
      for (let i = 0; i < trunkSegments; i++) {
        const t0 = i / trunkSegments, t1 = (i + 1) / trunkSegments;
        const a = trunkCurve.getPoint(t0), b = trunkCurve.getPoint(t1);
        const direction = b.clone().sub(a);
        const segment = new THREE.Mesh(
          new THREE.CylinderGeometry(.105 * size * (1 - t1 * .22), .19 * size * (1 - t0 * .18), direction.length(), 8),
          physical('#765238', .94)
        );
        segment.position.copy(a).add(b).multiplyScalar(.5);
        segment.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        segment.castShadow = true;
        group.add(segment);
      }
      for (let band = 1; band <= 5; band++) {
        const point = trunkCurve.getPoint(.20 + band * .13);
        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(.142 * size * (1 - band * .025), .025 * size, 5, 12),
          physical('#9c754d', .92)
        );
        collar.position.copy(point);
        collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), trunkCurve.getTangent(.20 + band * .13).normalize());
        group.add(collar);
      }
      const crown = trunkCurve.getPoint(1);
      for (let frond = 0; frond < 7; frond++) {
        const angle = frond / 7 * Math.PI * 2 + x * .12;
        const direction = new THREE.Vector3(Math.cos(angle) * 2.35 * size, -.95 * size, Math.sin(angle) * 2.35 * size).normalize();
        const blade = new THREE.Mesh(leafGeometry, leafMaterials[(Math.abs(Math.round(x)) + frond) % leafMaterials.length]);
        blade.position.copy(crown);
        blade.scale.setScalar(size);
        blade.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), direction);
        blade.rotateY(angle * .18);
        blade.castShadow = true;
        group.add(blade);
        const rachisCurve = new THREE.CatmullRomCurve3([
          crown.clone(),
          crown.clone().add(direction.clone().multiplyScalar(1.05 * size)).add(new THREE.Vector3(0, .22 * size, 0)),
          crown.clone().add(direction.clone().multiplyScalar(2.35 * size))
        ]);
        const rachis = new THREE.Mesh(
          new THREE.TubeGeometry(rachisCurve, 12, .035 * size, 5, false),
          physical('#8fb56a', .86)
        );
        rachis.castShadow = false;
        group.add(rachis);
      }
      const coconuts = new THREE.Mesh(
        new THREE.IcosahedronGeometry(.19 * size, 1),
        physical('#6d5738', .86)
      );
      coconuts.position.copy(crown).add(new THREE.Vector3(0, -.18 * size, 0));
      coconuts.scale.set(1.25, .88, 1.0);
      group.add(coconuts);
    };
    [
      [-5.8,-6.2,1.34,.7],[-2.5,-8.4,1.22,-.45],[3.5,-7.4,1.36,.25],
      [6.7,-3.6,1.22,-.55],[8.9,2.0,.92,.35],[10.0,6.0,.84,-.45],
      [-10.0,5.8,.86,.3],[-7.8,2.2,1.12,-.35],[-7.1,-1.8,1.18,.5]
    ].forEach(([x,z,size,lean]) => addPalm(x,z,size,lean));

    // Ferns, broad-leaf shrubs and small flowering plants fill the spaces between palms.
    for (let i = 0; i < 20; i++) {
      const angle = i * 2.399;
      const radius = 5.8 + (i % 5) * .73;
      const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius;
      for (let leaf = 0; leaf < 3; leaf++) {
        const frond = new THREE.Mesh(
          new THREE.ConeGeometry(.19, 1.18 + (leaf % 2) * .20, 5),
          physical(leaf % 2 ? '#258846' : '#5eaa49', .92)
        );
        frond.position.set(x + Math.cos(leaf * 2.1) * .22, .57, z + Math.sin(leaf * 2.1) * .22);
        frond.rotation.z = Math.cos(leaf * 2.1) * .36;
        frond.rotation.x = Math.sin(leaf * 2.1) * .36;
        group.add(frond);
      }
      if (i % 3 === 0) {
        const flower = new THREE.Mesh(
          new THREE.SphereGeometry(.09, 8, 6),
          physical(i % 2 ? '#f3d88e' : '#f0a78b', .75)
        );
        flower.position.set(x, .56, z);
        group.add(flower);
      }
    }

    // Weathered boulders and driftwood stones frame the sandy edge.
    for (let i = 0; i < 30; i++) {
      const angle = i * 2.399;
      const radius = 12.45 + (i % 4) * .42;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(.34 + (i % 4) * .13, 0),
        physical(['#77796d','#8b8877','#9b927a'][i % 3], .96)
      );
      rock.position.set(Math.cos(angle) * radius, -.015 + (i % 3) * .04, Math.sin(angle) * radius);
      rock.scale.set(1.35, .76, .98);
      rock.rotation.set(i * .27, angle, i * .13);
      group.add(rock);
    }
    for (let i = 0; i < 34; i++) {
      const angle = i * 2.399 + .4;
      const radius = 8.0 + (i % 6) * .88;
      const pebble = new THREE.Mesh(
        new THREE.DodecahedronGeometry(.11 + (i % 3) * .035, 0),
        physical('#aaa083', .98)
      );
      pebble.position.set(Math.cos(angle) * radius, .10, Math.sin(angle) * radius);
      pebble.scale.set(1.3, .55, .9);
      group.add(pebble);
    }

    // Three distinct wooden targets with painted bullseyes and small support braces.
    for (const [x,z] of [[-6.25,-2.2],[6.15,-5.15],[-7.0,5.15]]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(.12,.17,2.18,10), physical('#775035',.9));
      post.position.set(x,1.02,z);
      group.add(post);
      const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,1.56,10), physical('#9b7048',.85));
      crossbar.rotation.z = Math.PI / 2;
      crossbar.position.set(x,1.82,z);
      group.add(crossbar);
      const target = new THREE.Mesh(new THREE.CylinderGeometry(.49,.49,.14,40), physical('#e8d9b8',.84));
      target.rotation.x = Math.PI / 2;
      target.position.set(x,1.82,z + .09);
      group.add(target);
      const redRing = new THREE.Mesh(new THREE.TorusGeometry(.31,.055,8,40), physical('#b64d40',.72));
      redRing.position.set(x,1.82,z + .18);
      group.add(redRing);
      const bullseye = new THREE.Mesh(new THREE.CircleGeometry(.15,32), physical('#b64d40',.72));
      bullseye.position.set(x,1.82,z + .19);
      group.add(bullseye);
      for (const side of [-1,1]) {
        const brace = new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,1.08,7), physical('#68472f',.94));
        brace.position.set(x + side * .48,.82,z - .04);
        brace.rotation.z = side * -.43;
        group.add(brace);
      }
    }

    // Timber sign with a clean, readable in-world label.
    const signPost = new THREE.Mesh(new THREE.CylinderGeometry(.11,.15,2.25,9),physical('#65462f',.92));
    signPost.position.set(-5.35,1.02,7.05);
    group.add(signPost);
    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(2.8,.88,.17),physical('#8d6040',.84));
    signBoard.position.set(-5.35,1.98,7.05);
    group.add(signBoard);
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 640; signCanvas.height = 180;
    const signCtx = signCanvas.getContext('2d');
    signCtx.fillStyle = '#d9c394'; signCtx.fillRect(0,0,640,180);
    signCtx.fillStyle = '#503a2b'; signCtx.font = '900 54px Arial';
    signCtx.textAlign = 'center'; signCtx.textBaseline = 'middle';
    signCtx.fillText('TRAINING GROUNDS',320,91);
    const signTexture = new THREE.CanvasTexture(signCanvas);
    signTexture.colorSpace = THREE.SRGBColorSpace;
    const signFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.68,.76),
      new THREE.MeshBasicMaterial({map:signTexture})
    );
    signFace.position.set(-5.35,1.98,7.145);
    group.add(signFace);

    // A small weathered lookout deck on the far shore gives the location another silhouette.
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.0,.18,1.35),physical('#8c6749',.88));
    deck.position.set(3.25,.10,-10.35);
    deck.rotation.y = -.12;
    group.add(deck);
    for (let i = 0; i < 5; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(.045,.19,1.25),physical('#c29a6a',.9));
      plank.position.set(2.12 + i * .56,.205,-10.35);
      plank.rotation.y = -.12;
      group.add(plank);
    }
    for (const x of [2.0,4.5]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(.055,.065,1.0,8),physical('#755035',.9));
      rail.position.set(x,.57,-10.72);
      group.add(rail);
    }

    cameraBase.x = 4.9;
    cameraBase.y = 4.85;
    cameraBase.z = 12.9;
    cameraTarget.x = 0;
    cameraTarget.y = 1.35;
    cameraTarget.z = .15;
} else if (preset === 'floating-cubes') {
    makePlane('#141d2d', 38, 38, -1);
    const palette = ['#6e9b72', '#8b765a', '#687d91', '#a1a28a', sceneData.accent || '#a78bfa'];
    for (let i = 0; i < 22; i++) {
      const angle = i * 2.399;
      const radius = 1.5 + (i % 5) * .48;
      makeCube(Math.cos(angle) * radius, .3 + (i % 7) * .58, Math.sin(angle) * radius, palette[i % palette.length], [.55 + (i % 3) * .18, .55 + (i % 4) * .14, .55 + (i % 2) * .2], { float: i * .47 });
    }
    const torus = new THREE.Mesh(new THREE.TorusGeometry(4.1, .045, 10, 100), material(sceneData.accent || '#a78bfa', .35, .4, sceneData.accent || '#a78bfa'));
    torus.rotation.x = 1.1;
    group.add(torus);
  } else if (preset === 'abstract-orbit') {
    const sphere = makeSphere(0, 0, 0, 2.2, sceneData.accent || '#a78bfa', '#20143f');
    sphere.material.roughness = .25;
    sphere.material.metalness = .42;
    for (let i = 0; i < 5; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.3 + i * .38, .035, 8, 100), material(['#8aa0b9', '#e7b66a', '#70d7c4'][i % 3], .35, .55));
      ring.rotation.set(i * .34, i * .48, i * .25);
      group.add(ring);
    }
    for (let i = 0; i < 12; i++) makeCube(Math.sin(i) * 4, Math.cos(i * 1.3) * 2.3, Math.cos(i) * 4, ['#8aa0b9', '#e7b66a', '#70d7c4'][i % 3], [.22, .22, .22], { float: i });
  } else {
    makePlane('#35483e', 36, 36, -.55);
    addVoxelHills(5, 7);
    for (const [x, z] of [[-3, -1], [3, 2], [-4, 5]]) addTree(x, z);
    for (let i = 0; i < 12; i++) makeCube(-5 + i * .9, 7 + Math.sin(i) * .35, -7 + (i % 3) * 2, '#d8e4e7', [1.1, .35, .55], { float: i * .5 });
  }
  const actors = {};
  let projectile = null;
  if (preset === 'isle-practice') {
    const beat = sceneData.isleBeat || 'overview';
    if (beat === 'overview') { cameraBase.x = 4.5; cameraBase.y = 5.35; cameraBase.z = 14.2; }
    if (beat === 'hero-walk') { cameraBase.x = 4.3; cameraBase.y = 4.65; cameraBase.z = 12.8; }
    if (beat === 'archer-reveal' || beat === 'archer-shot') { cameraBase.x = 5.0; cameraBase.y = 4.55; cameraBase.z = 12.3; }
    if (beat === 'hero-dodge' || beat === 'hero-counter') { cameraBase.x = 4.65; cameraBase.y = 4.45; cameraBase.z = 12.1; }
    if (beat === 'final') { cameraBase.x = 5.4; cameraBase.y = 5.05; cameraBase.z = 13.8; }
    const clips = {
      overview: ['idle','idle'],
      'hero-walk': ['walk','idle'],
      'archer-reveal': ['idle','idle'],
      'archer-shot': ['idle','disparo'],
      'hero-dodge': ['sprintArmed','idle'],
      'hero-counter': ['slash','idle'],
      final: ['idle','idle']
    }[beat] || ['idle','idle'];
    actors.hero = createIsleActor('hero', [-1.65, 1.65], 2.35, 2.18, clips[0]);
    actors.archer = createIsleActor('archer', [1.75, -1.65], -.78, 2.02, clips[1]);
    if (beat === 'archer-shot' || beat === 'hero-dodge') {
      projectile = new THREE.Group();
      const wood = physical('#8b633e', .7);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.0,8),wood);
      shaft.rotation.x=Math.PI/2; projectile.add(shaft);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(.075,.22,8),physical('#b8c0c4',.32,.55));
      tip.rotation.x=Math.PI/2; tip.position.z=.59; projectile.add(tip);
      for(const side of [-1,1]){
        const feather=new THREE.Mesh(new THREE.BoxGeometry(.14,.018,.17),physical('#e2e0d2',.8));
        feather.position.set(side*.045,0,-.43); feather.rotation.z=side*.28; projectile.add(feather);
      }
      projectile.visible=false; group.add(projectile);
    }
  }
  camera.position.set(cameraBase.x, cameraBase.y, cameraBase.z);
  camera.lookAt(cameraTarget.x, cameraTarget.y, cameraTarget.z);
  return { scene, camera, group, renderer, sceneId: sceneData.id, cameraBase, cameraTarget, actors, projectile };
}
function renderThree(sceneData, localTime) {
  if (!state.threeWorld || state.threeWorld.sceneId !== sceneData.id) state.threeWorld = buildThreeWorld(sceneData);
  const world = state.threeWorld;
  const duration = Math.max(.1, Number(sceneData.duration) || 6);
  const t = Math.max(0, Math.min(1, localTime / duration));
  const ease = t * t * (3 - 2 * t);
  const motion = sceneData.motion || 'orbit';
  const popcornPreset = String(sceneData.preset || '').startsWith('popcorn-');
  if (popcornPreset) {
    const phaseBase = ({
      'popcorn-hook':0,
      'popcorn-inside':.22,
      'popcorn-pressure':.48,
      'popcorn-burst':.72,
      'popcorn-finale':.91
    })[sceneData.preset] ?? 0;
    const phase = Math.min(1,phaseBase+t*.12);
    const lights=world.scene.userData.popcornLighting;
    if(lights){
      lights.hemisphere.intensity=THREE.MathUtils.lerp(2.05,1.12,phase);
      lights.sun.intensity=THREE.MathUtils.lerp(3.45,.52,phase);
      lights.sun.color.set('#ffc078').lerp(new THREE.Color('#a6b4d0'),phase);
      lights.fill.intensity=THREE.MathUtils.lerp(1.05,.66,phase);
      lights.fill.color.set('#ffe3c1').lerp(new THREE.Color('#9eafce'),phase);
      lights.rim.intensity=THREE.MathUtils.lerp(.95,.42,phase);
      lights.soft.intensity=THREE.MathUtils.lerp(18,27,phase);
    }
    const duskSky=new THREE.Color('#e9a66f').lerp(new THREE.Color('#28394f'),phase);
    world.scene.background.copy(duskSky);
    if(world.scene.fog)world.scene.fog.color.copy(duskSky);
    const windowSky=world.scene.userData.popcornWindowSky;
    if(windowSky?.material?.color){
      windowSky.material.color.set('#f4b875').lerp(new THREE.Color('#42536e'),phase);
      if(windowSky.material.emissive)windowSky.material.emissive.set('#a94f29').lerp(new THREE.Color('#101c34'),phase);
    }
  }
  const base = world.cameraBase;
  const target = world.cameraTarget;
  const dx = base.x - target.x;
  const dz = base.z - target.z;
  const radius = Math.hypot(dx, dz);
  const baseAngle = Math.atan2(dx, dz);
  let cameraX = base.x;
  let cameraY = base.y;
  let cameraZ = base.z;

  if (motion === 'dolly-in') {
    cameraX = target.x + dx * (1 - .34 * ease);
    cameraZ = target.z + dz * (1 - .34 * ease);
    cameraY = base.y - .3 * ease + Math.sin(t * Math.PI) * .25;
  } else if (motion === 'crane-reveal') {
    cameraX = target.x + dx * (1.28 - .28 * ease);
    cameraZ = target.z + dz * (1.25 - .25 * ease);
    cameraY = base.y + 2.6 * (1 - ease);
  } else if (motion === 'orbit') {
    const angle = baseAngle + t * (popcornPreset ? .26 : (sceneData.preset === 'isle-practice' ? .20 : 1.12));
    cameraX = target.x + Math.sin(angle) * radius;
    cameraZ = target.z + Math.cos(angle) * radius;
    cameraY = base.y + Math.sin(t * Math.PI * 2) * .55;
  } else if (motion === 'orbit-fast') {
    const angle = baseAngle + t * (popcornPreset ? .42 : (sceneData.preset === 'isle-practice' ? .32 : 1.82));
    cameraX = target.x + Math.sin(angle) * radius;
    cameraZ = target.z + Math.cos(angle) * radius;
    cameraY = base.y + Math.sin(t * Math.PI * 2) * .8;
  } else if (motion === 'fly-through') {
    cameraX = base.x + Math.sin(t * Math.PI) * 1.1;
    cameraY = base.y - .7 * ease;
    cameraZ = target.z + dz * (1 - .42 * ease);
  } else if (motion === 'tracking') {
    cameraX = base.x + Math.sin(t * Math.PI * 1.35) * (sceneData.preset === 'isle-practice' ? .72 : 2.3);
    cameraY = base.y + Math.sin(t * Math.PI * 2) * .42;
    cameraZ = base.z - (sceneData.preset === 'isle-practice' ? .85 : 2.4) * ease;
  } else if (motion === 'crane-up') {
    cameraX = base.x * (1 - .12 * ease);
    cameraY = base.y + 3.0 * ease;
    cameraZ = base.z - 2.2 * ease;
  } else if (motion === 'pullback') {
    cameraX = target.x + dx * (1 + .42 * ease);
    cameraZ = target.z + dz * (1 + .42 * ease);
    cameraY = base.y + .65 * ease;
  } else if (motion === 'sweep') {
    const angle = baseAngle - .45 + t * .9;
    cameraX = target.x + Math.sin(angle) * radius;
    cameraZ = target.z + Math.cos(angle) * radius;
    cameraY = base.y + Math.sin(t * Math.PI) * 1.15;
  }

  const isleBeat = sceneData.preset === 'isle-practice' ? (sceneData.isleBeat || 'overview') : '';
  if (isleBeat && world.actors?.hero && world.actors?.archer) {
    const hero = world.actors.hero;
    const archer = world.actors.archer;
    const progress = Math.max(0, Math.min(1, localTime / Math.max(.1, duration)));
    hero.mixer.setTime(hero.action && ['slash','attack','thrust'].includes(hero.clip?.name) ? Math.min(localTime, hero.clip.duration) : localTime);
    archer.mixer.setTime(archer.action && archer.clip?.name === 'disparo' ? Math.min(localTime, archer.clip.duration) : localTime);
    hero.root.position.copy(hero.start);
    if (isleBeat === 'hero-walk') hero.root.position.x += Math.min(.72, progress * .9);
    if (isleBeat === 'hero-dodge') {
      const dodge = Math.max(0, Math.min(1, (localTime - .28) / 1.35));
      hero.root.position.x -= dodge * 1.15;
      hero.root.position.z += dodge * .9;
    }
    if (isleBeat === 'hero-counter') {
      const approach = Math.max(0, Math.min(1, (localTime - .18) / 1.05));
      hero.root.position.x += approach * 1.05;
      hero.root.position.z -= approach * .65;
    }
    if (world.projectile && ['archer-shot','hero-dodge'].includes(isleBeat)) {
      const flight = Math.max(0, Math.min(1, (localTime - .78) / 1.12));
      world.projectile.visible = localTime >= .78 && flight < 1;
      const start = new THREE.Vector3(archer.start.x, 1.56, archer.start.z + .22);
      const end = new THREE.Vector3(hero.root.position.x + .2, 1.32, hero.root.position.z + .12);
      const point = start.clone().lerp(end, flight);
      point.y += Math.sin(flight * Math.PI) * .42;
      world.projectile.position.copy(point);
      world.projectile.lookAt(end);
    }
    const cameraFocus = isleBeat === 'hero-counter' || isleBeat === 'hero-dodge' ? hero.root.position : (isleBeat === 'archer-shot' || isleBeat === 'archer-reveal' ? archer.root.position : null);
    if (cameraFocus) {
      world.cameraTarget.x = THREE.MathUtils.lerp(0, cameraFocus.x, .24);
      world.cameraTarget.y = THREE.MathUtils.lerp(1.25, 1.35, .24);
      world.cameraTarget.z = THREE.MathUtils.lerp(.35, cameraFocus.z, .24);
    } else {
      world.cameraTarget.x = 0; world.cameraTarget.y = 1.25; world.cameraTarget.z = .35;
    }
  }
  world.group.rotation.y = sceneData.preset === 'isle-practice' ? 0 : (popcornPreset
    ? Math.sin(localTime * .32) * .045
    : localTime * ((motion === 'orbit-fast' || motion === 'sweep') ? .11 : (sceneData.preset === 'prototype-desk' ? .018 : .045)));
  const fxTime = sceneData.preset === 'popcorn-burst' && localTime < .8 ? localTime * .42
    : sceneData.preset === 'popcorn-burst' ? .336 + (localTime - .8) * 1.12 : localTime;
  world.group.traverse((mesh) => {
    if(mesh===world.group)return;
    if(mesh.userData.float!==undefined)mesh.position.y=mesh.userData.baseY+Math.sin(localTime*1.8+mesh.userData.float)*.25;
    const fx=mesh.userData.popMotion;if(!fx)return;
    const elapsed=Math.max(0,fxTime-(fx.delay||0)),p=Math.max(0,Math.min(1,elapsed/(fx.duration||1))),ease=1-Math.pow(1-p,3);
    if(fx.type==='shake'){const popping=sceneData.preset==='popcorn-hook'?Math.max(0,Math.min(1,(localTime-2.02)/.2)):0;mesh.scale.setScalar(fx.baseScale*(1-popping*.96));mesh.position.x=fx.baseX+Math.sin(localTime*26)*(.035+Math.min(1,localTime/1.5)*.09);mesh.rotation.z=Math.sin(localTime*24)*(.035+Math.min(1,localTime/1.5)*.1);mesh.rotation.y=Math.sin(localTime*17)*.09;}
    else if(fx.type==='emerge'){mesh.scale.setScalar(fx.baseScale*Math.max(.015,ease));mesh.position.y=fx.baseY+Math.sin(localTime*7)*.09*p;mesh.rotation.y=Math.sin(localTime*2.8)*.18;}
    else if(fx.type==='shell'){mesh.position.x=fx.baseX+fx.side*ease*.82;mesh.rotation.z=fx.side*ease*.42;mesh.position.y=fx.baseY+ease*.18;}
    else if(fx.type==='fly'){mesh.position.set(fx.baseX+(fx.dx||0)*ease,fx.baseY+(fx.dy||0)*ease+Math.sin(localTime*5+fx.baseX)*.08,fx.baseZ+(fx.dz||0)*ease);mesh.rotation.set(localTime*(fx.spin||1),localTime*.7,localTime*(fx.spin||1)*.55);mesh.scale.setScalar(fx.baseScale*Math.max(.05,1-p*.18));}
    else if(fx.type==='drop'){mesh.position.x=fx.baseX+Math.sin(localTime*2.7+fx.phase)*.16;mesh.position.y=fx.baseY+Math.sin(localTime*3.4+fx.phase)*.22;mesh.position.z=fx.baseZ+Math.cos(localTime*2.1+fx.phase)*.12;}
    else if(fx.type==='bubble'){const rise=(localTime*.58+fx.phase)%1.95;mesh.position.x=fx.baseX+Math.sin(localTime*2.3+fx.phase)*.1;mesh.position.y=.92+rise;mesh.position.z=fx.baseZ+Math.cos(localTime*1.8+fx.phase)*.08;mesh.scale.setScalar(.55+rise*.28);}
    else if(fx.type==='steam'){mesh.position.x=fx.baseX+Math.sin(localTime*1.7+fx.phase)*.22;mesh.position.y=fx.baseY+((localTime*.62+fx.phase)%2.3);mesh.position.z=fx.baseZ+Math.cos(localTime*1.3+fx.phase)*.08;mesh.scale.setScalar(fx.baseScale*(.75+.22*Math.sin(localTime*2+fx.phase)));if(mesh.material?.opacity!==undefined)mesh.material.opacity=.18+.18*(1-Math.min(1,((localTime*.62+fx.phase)%2.3)/2.3));}
    else if(fx.type==='pressure'){const pulse=(elapsed*.65+fx.delay)%1;mesh.scale.setScalar(.7+pulse*.9);if(mesh.material?.opacity!==undefined)mesh.material.opacity=.62*(1-pulse);}
    else if(fx.type==='flame'){mesh.scale.y=.78+.28*Math.sin(localTime*15+fx.phase);mesh.position.y=fx.baseY+.08*Math.sin(localTime*12+fx.phase);}
    else if(fx.type==='float'){mesh.position.y=fx.baseY+Math.sin(localTime*2.8+fx.phase)*.14;mesh.rotation.y=Math.sin(localTime*1.5+fx.phase)*.12;}
  });
  world.camera.position.set(cameraX, cameraY, cameraZ);
  world.camera.lookAt(target.x + Math.sin(t * Math.PI) * .28, target.y, target.z);
  world.renderer.render(world.scene, world.camera);
  ctx.drawImage(world.renderer.domElement, 0, 0, W, H);
}
function renderFrame(time) {
  if (!state.project?.scenes.length) {
    ctx.fillStyle = '#090d15';
    ctx.fillRect(0, 0, W, H);
    return;
  }
  const duration = totalDuration();
  const safeTime = Math.max(0, Math.min(time, Math.max(0, duration - .001)));
  const active = currentSceneAt(safeTime);
  const scene = active.scene;
  const localTime = active.local;
  const accent = scene.accent || '#a78bfa';
  if (activeVisualStyle() === 'pixel-8bit') {
    drawPixelArtScene(scene, localTime);
  } else if (scene.kind === 'three') {
    if (state.renderer && THREE) renderThree(scene, localTime);
    else {
      ctx.fillStyle = scene.background || '#101b2b'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = scene.accent || '#a78bfa'; ctx.font = '700 30px Arial'; ctx.fillText('CARGANDO MOTOR 3D', 92, H * .52);
    }
  } else if (scene.kind === 'graphic') {
    drawGraphic(scene, localTime);
  } else {
    const background = scene.background || '#101725';
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, W, H);
    if (scene.kind === 'image' && scene.asset) {
      const video = state.videos.get(scene.asset);
      const image = state.images.get(scene.asset);
      if (video && video.readyState >= 2) {
        const sourceStart = Math.max(0, Number(scene.sourceStart) || 0);
        const sourceDuration = Math.max(.2, (Number.isFinite(video.duration) ? video.duration : sourceStart + 1) - sourceStart);
        const videoTime = sourceStart + (localTime % sourceDuration);
        if (state.playing || state.exporting) {
          if (Math.abs(video.currentTime - videoTime) > 1.2) { try { video.currentTime = videoTime; } catch { /* El clip continúa en el último frame disponible. */ } }
          if (video.paused) video.play().catch(() => {});
        } else {
          if (!video.paused) video.pause();
          if (Math.abs(video.currentTime - videoTime) > .08) { try { video.currentTime = videoTime; } catch { /* Se conserva el último frame válido. */ } }
        }
        drawCover(video, localTime, scene);
      } else if (image) {
        drawCover(image, localTime, scene);
      } else {
        ctx.fillStyle = '#151d2e';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = accent;
        ctx.globalAlpha = .16;
        ctx.beginPath();
        ctx.arc(W * .7, H * .34, 440, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#9ba8be';
        ctx.font = '600 25px Arial';
        ctx.fillText('RECURSO VISUAL PENDIENTE', 92, 1050);
      }
    } else {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, background);
      grad.addColorStop(1, '#080c15');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = .35;
      ctx.lineWidth = 3;
      ctx.strokeRect(68, 68, W - 136, H - 136);
      ctx.globalAlpha = 1;
    }
  }
  if (activeVisualStyle() !== 'pixel-8bit') gradientOverlay(accent, scene.kind === 'title' || scene.kind === 'three');
  // Each visual beat gets one concise callout; captions remain in the lower safe zone.
  drawVisualHighlight(scene, localTime);
  drawCaptions(scene, localTime);
  if (scene.transition === 'fade') {
    const fade = Math.min(1, localTime / .28, (scene.duration - localTime) / .28);
    if (fade < 1) {
      if (activeVisualStyle() === 'pixel-8bit') {
        // A deterministic block-dissolve, not a soft crossfade, for the 2D pixel engine.
        const enter = Math.min(1, localTime / .28);
        const leave = Math.min(1, Math.max(0, (scene.duration - localTime) / .28));
        const reveal = Math.min(enter, leave);
        const cols = 12, rows = 22, tileW = Math.ceil(W / cols), tileH = Math.ceil(H / rows);
        for (let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
          const seed = ((col*37 + row*71 + col*row*13) % 101) / 101;
          const hiddenAtStart = seed > enter;
          const hiddenAtEnd = seed < 1 - leave;
          if (hiddenAtStart || hiddenAtEnd) {
            ctx.fillStyle = seed < .5 ? '#090d25' : '#02040b';
            ctx.fillRect(col*tileW,row*tileH,tileW+1,tileH+1);
          }
        }
      } else {
        ctx.fillStyle = '#05070c'; ctx.globalAlpha = 1 - Math.max(0, fade);
        ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      }
    }
  }
  ui.previewTitle.textContent = scene.title || ('Escena ' + (active.index + 1));
  ui.current.textContent = formatClock(safeTime);
  ui.total.textContent = formatClock(duration);
  ui.scrubber.max = String(Math.max(1, duration));
  ui.scrubber.value = String(safeTime);
}
function renderList() {
  if (!state.project) {
    ui.list.innerHTML = '<div class="scene-empty">Abrí un paquete ZIP producido para revisar sus escenas.</div>';
    ui.count.textContent = '0 escenas';
    return;
  }
  ui.count.textContent = state.project.scenes.length + ' escenas';
  ui.list.innerHTML = state.project.scenes.map((scene, index) => {
    const active = scene.id === state.selectedId ? ' active' : '';
    const types = { image: 'IMAGEN / CLIP', title: 'TÍTULO', graphic: 'GRÁFICO', three: '3D' };
    return '<div class="scene-item-wrap' + active + '">' +
      '<button type="button" class="scene-item' + active + '" data-scene-id="' + safeText(scene.id) + '">' +
      '<span class="scene-item-number">' + String(index + 1).padStart(2, '0') + '</span>' +
      '<span class="scene-item-copy"><strong>' + safeText(scene.title || 'Escena sin título') + '</strong><small>' + formatClock(scene.duration) + ' · ' + types[scene.kind] + '</small></span>' +
      '<span class="scene-item-kind">' + (scene.kind === 'three' ? '◇' : '●') + '</span></button>' +
      '<span class="scene-order-controls"><button type="button" data-move="-1" data-id="' + safeText(scene.id) + '" title="Mover antes" ' + (index === 0 ? 'disabled' : '') + '>↑</button><button type="button" data-move="1" data-id="' + safeText(scene.id) + '" title="Mover después" ' + (index === state.project.scenes.length - 1 ? 'disabled' : '') + '>↓</button></span>' +
      '</div>';
  }).join('');
  ui.list.querySelectorAll('[data-scene-id]').forEach((button) => {
    button.addEventListener('click', () => {
      pausePreview();
      const index = state.project.scenes.findIndex((scene) => scene.id === button.dataset.sceneId);
      if (index < 0) return;
      state.selectedId = button.dataset.sceneId;
      state.currentTime = sceneStart(index);
      renderAll();
    });
  });
  ui.list.querySelectorAll('[data-move]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      pausePreview();
      moveScene(button.dataset.id, Number(button.dataset.move));
    });
  });
}
function renderTimeline() {
  if (!state.project?.scenes.length) {
    ui.timeline.innerHTML = '<div class="scene-timeline-empty">La secuencia del video aparecerá acá.</div>';
    ui.timelineDuration.textContent = '00:00';
    return;
  }
  const total = Math.max(.001, totalDuration());
  ui.timelineDuration.textContent = formatClock(total);
  ui.timeline.innerHTML = state.project.scenes.map((scene, index) => {
    const width = Math.max(7, scene.duration / total * 100);
    const active = scene.id === state.selectedId ? ' active' : '';
    return '<button class="scene-timeline-clip' + active + '" data-timeline-id="' + safeText(scene.id) + '" style="flex:' + width.toFixed(3) + ' 1 0" title="' + safeText(scene.title) + ' · ' + scene.duration.toFixed(1) + ' s"><strong>' + String(index + 1).padStart(2, '0') + ' · ' + safeText(scene.title) + '</strong><small>' + scene.duration.toFixed(1) + 's</small></button>';
  }).join('');
  ui.timeline.querySelectorAll('[data-timeline-id]').forEach((button) => {
    button.addEventListener('click', () => {
      pausePreview();
      const index = state.project.scenes.findIndex((scene) => scene.id === button.dataset.timelineId);
      if (index < 0) return;
      state.selectedId = button.dataset.timelineId;
      state.currentTime = sceneStart(index);
      renderAll();
    });
  });
}
function moveScene(id, direction) {
  if (!state.project) return;
  const scenes = state.project.scenes;
  const index = scenes.findIndex((scene) => scene.id === id);
  const next = index + direction;
  if (index < 0 || next < 0 || next >= scenes.length) return;
  const current = currentSceneAt(state.currentTime);
  const local = current.scene?.id === id ? current.local : 0;
  [scenes[index], scenes[next]] = [scenes[next], scenes[index]];
  const newIndex = scenes.findIndex((scene) => scene.id === id);
  state.currentTime = sceneStart(newIndex) + Math.min(local, scenes[newIndex].duration - .05);
  renderAll();
  status(state.project.title, 'Orden de escenas actualizado.');
}
function splitSelectedAtPlayhead() {
  if (!state.project?.scenes.length) return;
  const active = currentSceneAt(state.currentTime);
  const scene = active.scene, local = active.local, index = active.index;
  if (!scene || local < .5 || local > scene.duration - .5) {
    status('No se puede dividir ahí', 'Ubicá el cabezal al menos medio segundo dentro de la escena.');
    return;
  }
  const right = { ...scene, id: createId(), sourceStart: (Number(scene.sourceStart) || 0) + local, duration: scene.duration - local,
    captions: (scene.captions || []).filter((cue) => cue.end > local).map((cue) => ({ ...cue, start: Math.max(0, cue.start - local), end: Math.max(.05, cue.end - local) })) };
  scene.duration = local;
  scene.captions = (scene.captions || []).filter((cue) => cue.start < local).map((cue) => ({ ...cue, end: Math.min(local, cue.end) })).filter((cue) => cue.end > cue.start);
  state.project.scenes.splice(index + 1, 0, right);
  state.selectedId = right.id;
  renderAll();
  status(state.project.title, 'Escena dividida en el cabezal de reproducción.');
}
function duplicateSelectedScene() {
  const scene = selectedScene();
  if (!scene) return;
  const index = state.project.scenes.findIndex((item) => item.id === scene.id);
  const copy = { ...scene, id: createId(), captions: (scene.captions || []).map((cue) => ({ ...cue })) };
  state.project.scenes.splice(index + 1, 0, copy);
  state.selectedId = copy.id;
  state.currentTime = sceneStart(index + 1);
  renderAll();
  status(state.project.title, 'Escena duplicada.');
}
function parseCaptions(value, duration) {
  const lines = String(value || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const cues = [];
  for (const line of lines) {
    const match = line.match(/^\s*(\d+(?:\.\d+)?)\s*\|\s*(\d+(?:\.\d+)?)\s*\|\s*(.+?)\s*$/);
    if (!match) continue;
    const start = Math.max(0, Math.min(duration, Number(match[1])));
    const end = Math.max(0, Math.min(duration, Number(match[2])));
    if (end > start) cues.push({ start, end, text: match[3].slice(0, 220) });
  }
  return cues.sort((a, b) => a.start - b.start);
}

function updateInspector() {
  const scene = selectedScene();
  ui.inspectorEmpty.classList.toggle('hidden', Boolean(scene));
  ui.inspectorFields.classList.toggle('hidden', !scene);
  ui.deleteScene.classList.toggle('hidden', !scene);
  if (!scene) return;
  ui.kind.value = scene.kind;
  ui.duration.value = scene.duration;
  ui.title.value = scene.title;
  ui.subtitle.value = scene.subtitle;
  ui.voiceText.value = scene.voiceText || '';
  if (ui.voiceSpeaker) ui.voiceSpeaker.value = scene.voiceSpeaker || 'female';
  if (ui.femaleVoice) ui.femaleVoice.value = scene.femaleVoiceId || 'ef_dora';
  if (ui.maleVoice) ui.maleVoice.value = scene.maleVoiceId || 'em_alex';
  ui.kicker.value = scene.kicker;
  ui.accent.value = scene.accent;
  ui.preset.value = scene.preset;
  ui.imageControls.classList.toggle('hidden', scene.kind !== 'image');
  ui.threeControls.classList.toggle('hidden', scene.kind !== 'three');
  const asset = scene.asset ? (state.images.has(scene.asset) || state.videos.has(scene.asset) ? scene.asset.split('/').pop() : scene.asset) : 'Sin recurso visual asignado';
  ui.assetLabel.textContent = asset;
  ui.captions.value = (scene.captions || []).map((cue) => cue.start.toFixed(2) + ' | ' + cue.end.toFixed(2) + ' | ' + cue.text).join('\n');
  ui.transition.value = scene.transition || 'cut';
}
function renderAll() {
  if (ui.visualStyle && state.project) ui.visualStyle.value = state.project.visualStyle || 'cinematic';
  renderList();
  updateInspector();
  refreshPreviewPlaybackControl();
  ui.stop.disabled = !state.project?.scenes.length;
  ui.scrubber.disabled = !state.project?.scenes.length;
  ui.export.disabled = !state.project?.scenes.length || state.exporting || state.audioGenerating || !state.audioFiles.narration;
  if (ui.testTts) ui.testTts.disabled = !state.project?.scenes.length || state.audioGenerating;
  ui.saveProject.disabled = !state.project?.scenes.length || state.audioGenerating;
  ui.canvasEmpty.classList.toggle('hidden', Boolean(state.project?.scenes.length));
  renderTimeline();
  renderFrame(state.currentTime);
}
function invalidateGeneratedNarration() {
  const isGenerated = String(state.project?.audio?.narration || '').startsWith('generated:');
  if (!isGenerated || !state.audioFiles.narration) return;
  pausePreview();
  const oldUrl = state.audioUrls.narration;
  if (oldUrl) {
    URL.revokeObjectURL(oldUrl);
    state.urls = state.urls.filter((url) => url !== oldUrl);
  }
  state.audioUrls.narration = '';
  state.audioFiles.narration = null;
  state.project.audio.narration = '';
  if (state.previewAudio.narration) {
    state.previewAudio.narration.pause();
    state.previewAudio.narration.removeAttribute('src');
    state.previewAudio.narration = null;
  }
  if (ui.ttsNarrationPlayer) {
    ui.ttsNarrationPlayer.pause();
    ui.ttsNarrationPlayer.removeAttribute('src');
    ui.ttsNarrationPlayer.load();
    ui.ttsNarrationPlayer.classList.add('hidden');
  }
  ui.narrationLabel.textContent = 'Texto modificado · regenerar voz';
  if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'Cambiaste el texto de narración. Regenerá la voz completa para mantener voz y subtítulos sincronizados.';
  ui.export.disabled = true;
  refreshPreviewPlaybackControl();
}
function patchSelected(patch) {
  const scene = selectedScene();
  if (!scene) return;
  Object.assign(scene, patch);
  renderList();
  renderTimeline();
  renderFrame(state.currentTime);
}
function addScene(kind) {
  if (!state.project) state.project = normalizeProject({ title: 'Nuevo proyecto', scenes: [] });
  const scene = {
    id: createId(),
    kind: kind || 'image',
    duration: 5,
    title: 'Nueva escena',
    subtitle: '',
    kicker: '',
    asset: '',
    preset: 'voxel-world',
    background: '#111827',
    accent: '#a78bfa',
    motion: 'slow-zoom',
    transition: 'cut',
    captions: []
  };
  state.project.scenes.push(scene);
  state.selectedId = scene.id;
  state.currentTime = totalDuration() - scene.duration;
  ui.canvasEmpty.classList.add('hidden');
  status(state.project.title, state.project.scenes.length + ' escenas · cambios locales');
  renderAll();
}
function updateAudioTrack(key, file) {
  if (!file) return;
  if (state.audioUrls[key]) URL.revokeObjectURL(state.audioUrls[key]);
  state.audioUrls[key] = makeUrl(file);
  state.audioFiles[key] = file;
  if (key === 'narration' && ui.ttsNarrationPlayer) { ui.ttsNarrationPlayer.src = state.audioUrls[key]; ui.ttsNarrationPlayer.classList.remove('hidden'); ui.ttsNarrationPlayer.load(); if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'Narración cargada · podés escucharla acá.'; }
  if (state.previewAudio[key]) { state.previewAudio[key].pause(); state.previewAudio[key] = null; }
  if (state.project) state.project.audio[key] = '__' + key + '__';
  if (key === 'narration') ui.narrationLabel.textContent = file.name;
  else ui.musicLabel.textContent = file.name;
  renderAll();
  status(state.project?.title || 'Proyecto nuevo', 'Pista de ' + (key === 'music' ? 'música' : 'narración') + ' agregada.');
}
function selectAsset(file) {
  const scene = selectedScene();
  if (!scene || !file) return;
  if (scene.asset && state.images.has(scene.asset)) state.images.delete(scene.asset);
  const path = '__local__/' + createId() + '/' + file.name;
  scene.asset = path;
  addAsset(path, file).then(() => {
    renderAll();
    status(state.project.title, 'Recurso visual agregado a ' + scene.title + '.');
  });
}
function addAudioInput(key, file) {
  updateAudioTrack(key, file);
}
function pausePreviewAudio() {
  for (const audio of Object.values(state.previewAudio)) if (audio) audio.pause();
}
function syncPreviewAudio(time) {
  const starts = [];
  if (!state.project) return Promise.resolve(starts);
  for (const key of ['narration', 'music']) {
    const url = state.audioUrls[key];
    if (!url) continue;
    let audio = state.previewAudio[key];
    if (!audio || audio.src !== new URL(url, window.location.href).href) {
      if (audio) { audio.pause(); audio.removeAttribute('src'); }
      audio = new Audio(url);
      audio.preload = 'auto';
      audio.volume = 1;
      state.previewAudio[key] = audio;
    }
    audio.volume = key === 'music' ? Math.max(0, Math.min(1, Number(state.project.audio.musicVolume ?? .30))) : 1;
    audio.muted = false;
    if (audio.readyState > 0) {
      try { audio.currentTime = Math.max(0, Math.min(time, Number.isFinite(audio.duration) ? audio.duration : time)); } catch {}
    } else {
      audio.addEventListener('loadedmetadata', () => {
        try { audio.currentTime = Math.max(0, Math.min(time, Number.isFinite(audio.duration) ? audio.duration : time)); } catch {}
      }, { once: true });
    }
    try {
      // Call play synchronously from the button's click handler so Chrome's
      // user-activation policy does not reject the audio.
      const attempt = audio.play();
      starts.push(Promise.resolve(attempt).then(
        () => ({ key, ok: true }),
        (error) => ({ key, ok: false, error })
      ));
    } catch (error) {
      starts.push(Promise.resolve({ key, ok: false, error }));
    }
  }
  return Promise.all(starts);
}
function pausePreview() {
  state.playing = false;
  if (state.frame) cancelAnimationFrame(state.frame);
  state.frame = 0;
  pausePreviewAudio();
  if (state.project) renderFrame(state.currentTime);
  refreshPreviewPlaybackControl();
}
function stopPreview() {
  pausePreview();
  for (const audio of Object.values(state.previewAudio)) if (audio) { try { audio.currentTime = 0; } catch {} }
}
function playPreview() {
  if (!state.project?.scenes.length || state.playing || state.audioGenerating) return;
  if (hasNarrationText() && !hasReadyNarration()) {
    refreshPreviewPlaybackControl();
    status('Narración todavía no disponible', 'Esperá a que Kokoro termine de generarse. No se va a reproducir el montaje en silencio.');
    return;
  }
  state.playing = true;
  if (state.currentTime >= totalDuration() - .1) state.currentTime = 0;
  state.playOffset = state.currentTime;
  state.playStartedAt = performance.now();
  const audioStart = syncPreviewAudio(state.currentTime);
  ui.play.textContent = 'Ⅱ Pausar';
  if (ui.previewAudioStatus) ui.previewAudioStatus.textContent = hasReadyNarration()
    ? 'Iniciando narración Kokoro y subtítulos…'
    : 'Reproduciendo vista previa.';
  void audioStart.then((results) => {
    const narration = results.find((result) => result.key === 'narration');
    const failed = narration && !narration.ok ? narration : results.find((result) => !result.ok);
    if (failed && state.playing) {
      pausePreview();
      const reason = failed.error?.name === 'NotAllowedError'
        ? 'Chrome bloqueó la reproducción. Volvé a pulsar “Reproducir con sonido”.'
        : (failed.error?.message || 'El navegador no pudo iniciar la pista de audio.');
      if (ui.previewAudioStatus) ui.previewAudioStatus.textContent = 'No se pudo iniciar el audio: ' + reason;
      status('No se pudo iniciar la narración', reason);
      return;
    }
    if (state.playing && ui.previewAudioStatus) {
      ui.previewAudioStatus.textContent = narration
        ? 'Reproduciendo voz Dora · subtítulos sincronizados.'
        : 'Reproduciendo vista previa.';
    }
  });
  const tick = (now) => {
    if (!state.playing) return;
    state.currentTime = state.playOffset + (now - state.playStartedAt) / 1000;
    if (state.currentTime >= totalDuration()) {
      state.currentTime = 0;
      stopPreview();
      return;
    }
    renderFrame(state.currentTime);
    state.frame = requestAnimationFrame(tick);
  };
  state.frame = requestAnimationFrame(tick);
}
async function getFFmpeg() {
  if (state.ffmpeg) return state.ffmpeg;
  const ffmpegModule = await import('@ffmpeg/ffmpeg');
  const utilModule = await import('@ffmpeg/util');
  fetchFileFn = utilModule.fetchFile;
  toBlobURLFn = utilModule.toBlobURL;
  const ffmpeg = new ffmpegModule.FFmpeg();
  ffmpeg.on('log', ({ message }) => {
    if (message && /error/i.test(message)) console.warn('[Isle Survivors Studio FFmpeg]', message);
  });
  ffmpeg.on('progress', ({ progress }) => {
    if (Number.isFinite(progress)) updateProgress('Convirtiendo el render a MP4…', (state.ffmpegProgressStart ?? 72) + progress * (state.ffmpegProgressSpan ?? 27));
  });
  const base = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm';
  const coreURL = await toBlobURLFn(base + '/ffmpeg-core.js', 'text/javascript');
  const wasmURL = await toBlobURLFn(base + '/ffmpeg-core.wasm', 'application/wasm');
  await ffmpeg.load({ coreURL, wasmURL });
  state.ffmpeg = ffmpeg;
  return ffmpeg;
}
function schedulePopcornSoundEffects(audioContext,destination) {
  const rate=audioContext.sampleRate,buffer=audioContext.createBuffer(1,Math.ceil(rate*.45),rate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.75;
  const base=audioContext.currentTime+.16;
  const noise=(when,duration,volume,frequency=1400,type='bandpass')=>{
    const src=audioContext.createBufferSource();src.buffer=buffer;src.loop=true;const filter=audioContext.createBiquadFilter();filter.type=type;filter.frequency.setValueAtTime(frequency,when);
    const gain=audioContext.createGain();gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),when+.025);gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
    src.connect(filter);filter.connect(gain);gain.connect(destination);src.start(when);src.stop(when+duration+.02);
  };
  const tone=(when,from,to,duration,volume=.04,wave='sine')=>{
    const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type=wave;osc.frequency.setValueAtTime(from,when);osc.frequency.exponentialRampToValueAtTime(Math.max(20,to),when+duration);
    gain.gain.setValueAtTime(.0001,when);gain.gain.exponentialRampToValueAtTime(volume,when+.018);gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
    osc.connect(gain);gain.connect(destination);osc.start(when);osc.stop(when+duration+.02);
  };
  let cursor=0;
  (state.project?.scenes||[]).forEach(scene=>{
    const start=base+cursor,preset=scene.preset;
    if(preset==='popcorn-hook'){noise(start+.45,.5,.035,850,'lowpass');tone(start+2.12,230,75,.24,.085,'triangle');noise(start+2.1,.16,.11,2200,'highpass');tone(start+2.18,740,260,.28,.025);}
    else if(preset==='popcorn-inside'){for(let i=0;i<4;i++)tone(start+1.2+i*.9,520+i*85,760+i*70,.16,.018);}
    else if(preset==='popcorn-pressure'){noise(start+.35,Math.min(2.1,Math.max(.8,scene.duration-1)),.032,1850,'highpass');for(let i=0;i<3;i++)tone(start+.65+i*.58,125,220,.22,.026);}
    else if(preset==='popcorn-burst'){noise(start+1.05,.22,.15,1600,'highpass');tone(start+1.04,185,48,.35,.12,'triangle');noise(start+1.12,.68,.055,900,'lowpass');}
    else if(preset==='popcorn-finale'){for(let i=0;i<13;i++){const at=start+.22+i*.19;noise(at,.065,.026,1900+(i%4)*280,'highpass');tone(at,620+(i%3)*105,360,.07,.012);}noise(start+1.1,.42,.035,950,'lowpass');}
    cursor+=Number(scene.duration)||0;
  });
}

async function recordCanvas(visualStyle = null, progressStart = 0, progressSpan = 36) {
  if (hasNarrationText() && !hasReadyNarration()) {
    throw new Error('No se puede renderizar sin la pista TTS. Generá la voz Kokoro y esperá a que figure como lista.');
  }
  const previousRenderStyle = state.renderStyleOverride;
  state.renderStyleOverride = visualStyle || previousRenderStyle;
  const videoStream = ui.canvas.captureStream(30);
  let audioContext = null;
  const audioElements = [];
  const audioTracks = [];
  try {
    const hasPopcornEffects = Boolean(state.project?.scenes.some((scene) => String(scene.preset || '').startsWith('popcorn-')));
    const hasAudio = Boolean(state.audioUrls.narration || state.audioUrls.music);
    if (hasAudio || hasPopcornEffects) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioContextClass();
      const destination = audioContext.createMediaStreamDestination();
      const tracks = [
        { key: 'narration', volume: 1 },
        { key: 'music', volume: Number(state.project.audio.musicVolume || .16) }
      ];
      for (const item of tracks) {
        const url = state.audioUrls[item.key];
        if (!url) continue;
        const audio = new Audio(url);
        audio.preload = 'auto';
        audio.loop = false;
        const source = audioContext.createMediaElementSource(audio);
        const gain = audioContext.createGain();
        gain.gain.value = item.volume;
        source.connect(gain);
        gain.connect(destination);
        audioElements.push(audio);
        audioTracks.push(...destination.stream.getAudioTracks());
      }
      await audioContext.resume();
      if (audioContext.state !== 'running') throw new Error('Chrome no habilitó la salida de audio para el render. Volvé a pulsar Renderizar MP4.');
      if (hasPopcornEffects) { schedulePopcornSoundEffects(audioContext, destination); audioTracks.push(...destination.stream.getAudioTracks()); }
      for (const audio of audioElements) {
        try { await audio.play(); }
        catch (error) { throw new Error('No se pudo iniciar la pista ' + (audio.src === state.audioUrls.narration ? 'de narración' : 'de música') + ': ' + (error.message || error.name)); }
      }
      const uniqueTracks = Array.from(new Set(audioTracks));
      if (!uniqueTracks.length) throw new Error('El render no pudo crear una pista de audio.');
      uniqueTracks.forEach((track) => videoStream.addTrack(track));
    }
    const mimeType = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find((type) => MediaRecorder.isTypeSupported(type));
    if (!mimeType) throw new Error('Este navegador no admite grabación WebM. Probá con una versión reciente de Chrome o Edge.');
    const recorder = new MediaRecorder(videoStream, { mimeType, videoBitsPerSecond: 12000000 });
    const chunks = [];
    const duration = totalDuration();
    return await new Promise((resolve, reject) => {
      let started = 0;
      const tick = (now) => {
        const elapsed = (now - started) / 1000;
        const time = Math.min(duration, elapsed);
        renderFrame(time);
        updateProgress('Renderizando ' + (visualStyle === 'pixel-8bit' ? 'Pixel Art 2D' : '3D cinematográfico') + '…', progressStart + Math.min(1, time / duration) * progressSpan);
        if (time >= duration) {
          recorder.stop();
          return;
        }
        requestAnimationFrame(tick);
      };
      recorder.ondataavailable = (event) => { if (event.data?.size) chunks.push(event.data); };
      recorder.onerror = (event) => reject(event.error || new Error('Falló la grabación del lienzo.'));
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      started = performance.now();
      recorder.start(500);
      renderFrame(0);
      requestAnimationFrame(tick);
    });
  } finally {
    audioElements.forEach((audio) => { audio.pause(); audio.src = ''; });
    if (audioContext) await audioContext.close().catch(() => {});
    videoStream.getTracks().forEach((track) => track.stop());
    state.renderStyleOverride = previousRenderStyle;
  }
}
function encodeMonoWav(samples, sampleRate) {
  const bytesPerSample = 2;
  const buffer = new ArrayBuffer(44 + samples.length * bytesPerSample);
  const view = new DataView(buffer);
  const writeString = (offset, value) => { for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i)); };
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * bytesPerSample, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * bytesPerSample, true);
  view.setUint16(32, bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, samples.length * bytesPerSample, true);
  let peak = 0;
  for (let i = 0; i < samples.length; i++) peak = Math.max(peak, Math.abs(samples[i]));
  const gain = peak > .92 ? .92 / peak : (peak > 0 ? Math.min(8, .86 / peak) : 1);
  for (let i = 0; i < samples.length; i++) {
    const value = Math.max(-1, Math.min(1, samples[i] * gain));
    view.setInt16(44 + i * 2, value < 0 ? value * 32768 : value * 32767, true);
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

function createOriginalMusic(duration) {
  const sampleRate = 24000;
  const length = Math.max(sampleRate, Math.ceil((duration + .8) * sampleRate));
  const samples = new Float32Array(length);
  const chords = [
    [130.81, 164.81, 196.00],
    [110.00, 130.81, 164.81],
    [87.31, 110.00, 130.81],
    [98.00, 123.47, 146.83]
  ];
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const chordIndex = Math.floor(t / 10) % chords.length;
    const chord = chords[chordIndex];
    const swell = .55 + .45 * Math.sin(2 * Math.PI * .055 * t - 1.2);
    const pad = (
      Math.sin(2 * Math.PI * chord[0] * t) * .42 +
      Math.sin(2 * Math.PI * chord[1] * t + .3) * .31 +
      Math.sin(2 * Math.PI * chord[2] * t + .7) * .27
    ) * swell;
    const beat = Math.floor(t / 2.5);
    const local = t - beat * 2.5;
    const note = chord[(beat + 1) % 3] * 2;
    const pluck = Math.exp(-local * 2.5) * Math.sin(2 * Math.PI * note * local) * .7;
    const air = Math.sin(2 * Math.PI * 392 * t) * .025 + Math.sin(2 * Math.PI * 523.25 * t + .5) * .018;
    const fadeIn = Math.min(1, t / 2.4);
    const fadeOut = Math.min(1, Math.max(0, (duration + .7 - t) / 3.2));
    samples[i] = (pad * .22 + pluck * .09 + air) * fadeIn * fadeOut;
  }
  return encodeMonoWav(samples, sampleRate);
}

let kokoroWorker = null;
let kokoroReadyPromise = null;
let kokoroReadyResolve = null;
let kokoroReadyReject = null;
let kokoroInitTimer = null;
let kokoroRequestId = 0;
const kokoroPendingRequests = new Map();
const KOKORO_INIT_TIMEOUT_MS = 600000;
const KOKORO_REQUEST_TIMEOUT_MS = 150000;
const KOKORO_VOICE_IDS = { female: 'ef_dora', male: 'em_alex' };
const KOKORO_VOICE_NAMES = Object.fromEntries(KOKORO_VOICE_CATALOG.map((voice) => [voice.id, voice.name]));
const KOKORO_ALLOWED_VOICE_IDS = new Set(KOKORO_VOICE_CATALOG.map((voice) => voice.id));
const KOKORO_SPEAKER_NAMES = { female: 'Exploradora', male: 'Explorador' };
function getSceneVoiceId(scene, speaker) {
  const selected = speaker === 'male' ? scene?.maleVoiceId : scene?.femaleVoiceId;
  const voice = KOKORO_VOICE_CATALOG.find((entry) => entry.id === selected && entry.locale === 'Español');
  return voice?.id || KOKORO_VOICE_IDS[speaker] || KOKORO_VOICE_IDS.female;
}
function populateKokoroVoiceSelectors(runtimeVoices = []) {
  const runtimeIds = new Set(runtimeVoices.map((voice) => voice.voiceId).filter(Boolean));
  const hasRuntimeList = runtimeIds.size > 0;
  const spanishVoices = KOKORO_VOICE_CATALOG.filter((entry) =>
    entry.locale === 'Español' && (!hasRuntimeList || runtimeIds.has(entry.id))
  );

  for (const [select, fallback] of [
    [ui.femaleVoice, 'ef_dora'],
    [ui.maleVoice, 'em_alex']
  ]) {
    if (!select) continue;
    const previous = select.value || fallback;
    select.replaceChildren();

    const group = document.createElement('optgroup');
    group.label = 'Español · todas las voces';
    select.appendChild(group);

    for (const voice of spanishVoices) {
      const option = document.createElement('option');
      option.value = voice.id;
      const runtime = runtimeVoices.find((entry) => entry.voiceId === voice.id);
      const displayName = runtime?.displayName || voice.name;
      const genderLabel = voice.gender === 'female' ? 'Femenina' : 'Masculina';
      option.textContent = `${displayName} · ${genderLabel}`;
      option.title = `${displayName} — Español (${genderLabel.toLowerCase()}) · ${voice.id}`;
      group.appendChild(option);
    }

    select.value = [...select.options].some((option) => option.value === previous) ? previous : fallback;
  }
}

populateKokoroVoiceSelectors();

function clearKokoroPendingTimer(pending) {
  if (pending?.timer) clearTimeout(pending.timer);
}

function failKokoroWorker(error) {
  if (kokoroInitTimer) clearTimeout(kokoroInitTimer);
  kokoroInitTimer = null;
  kokoroReadyReject?.(error);
  kokoroReadyResolve = null;
  kokoroReadyReject = null;
  for (const pending of kokoroPendingRequests.values()) {
    clearKokoroPendingTimer(pending);
    pending.reject(error);
  }
  kokoroPendingRequests.clear();
  kokoroWorker?.terminate();
  kokoroWorker = null;
  kokoroReadyPromise = null;
}

function ensureKokoroWorker() {
  if (!kokoroWorker) {
    kokoroWorker = new Worker('/kokoro-worker.js?v=kokoro-esm-all-voices-20261203c', { type: 'module' });
    kokoroWorker.onmessage = (event) => {
      const data = event.data || {};
      if (data.type === 'progress') {
        const label = data.label || 'Preparando voz Kokoro…';
        const percent = Number(data.percent) || 0;
        if (data.indeterminate) {
          ui.progress.classList.remove('hidden');
          ui.progressLabel.textContent = label;
          ui.progressPercent.textContent = '…';
          ui.progressBar.style.width = '36%';
          ui.progressBar.classList.add('indeterminate');
        } else updateProgress(label, percent);
        if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = label;
        if (state.audioGenerating && !state.playing && ui.play) ui.play.textContent = 'Kokoro · preparando voz…';
        if (state.audioGenerating && !state.playing && ui.previewAudioStatus) ui.previewAudioStatus.textContent = label;
        return;
      }
      if (data.type === 'ready') {
        if (kokoroInitTimer) clearTimeout(kokoroInitTimer);
        kokoroInitTimer = null;
        kokoroReadyResolve?.(data);
        kokoroReadyResolve = null;
        kokoroReadyReject = null;
        populateKokoroVoiceSelectors(data.voices || []);
        const backend = data.backend || 'GPU con fallback CPU';
        if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'Kokoro listo · 3 voces en español · aceleración ' + backend + '.';
        if (state.audioGenerating && !state.playing && ui.play) ui.play.textContent = 'Kokoro listo · generando narración…';
        if (state.audioGenerating && !state.playing && ui.previewAudioStatus) ui.previewAudioStatus.textContent = 'Voz neural Kokoro lista · ahora se sintetizan las frases.';
        return;
      }
      if (data.type === 'audio') {
        const pending = kokoroPendingRequests.get(data.id);
        if (pending) {
          clearKokoroPendingTimer(pending);
          kokoroPendingRequests.delete(data.id);
          pending.resolve({ audio: data.audio, sampling_rate: data.sampleRate });
        }
        return;
      }
      if (data.type === 'error') {
        const error = new Error(data.error || 'Falló el motor Kokoro.');
        if (data.id == null) {
          failKokoroWorker(error);
        } else {
          const pending = kokoroPendingRequests.get(data.id);
          if (pending) {
            clearKokoroPendingTimer(pending);
            kokoroPendingRequests.delete(data.id);
            pending.reject(error);
          }
        }
      }
    };
    kokoroWorker.onerror = (event) => {
      failKokoroWorker(new Error(event.message || 'El trabajador Kokoro se detuvo inesperadamente.'));
    };
    kokoroWorker.onmessageerror = () => {
      failKokoroWorker(new Error('El navegador no pudo recibir los datos del motor Kokoro.'));
    };
    kokoroReadyPromise = new Promise((resolve, reject) => {
      kokoroReadyResolve = resolve;
      kokoroReadyReject = reject;
    });
    kokoroInitTimer = setTimeout(() => {
      failKokoroWorker(new Error('Kokoro tardó más de 10 minutos en inicializarse. Revisá la conexión, recargá el estudio y reintentá.'));
    }, KOKORO_INIT_TIMEOUT_MS);
    try {
      kokoroWorker.postMessage({ type: 'init' });
    } catch (error) {
      failKokoroWorker(new Error('No se pudo iniciar Kokoro: ' + (error.message || error)));
    }
  }
  return kokoroReadyPromise;
}

async function getSpanishTtsPipeline() {
  await ensureKokoroWorker();
  return (text, voiceId = KOKORO_VOICE_IDS.female) => new Promise((resolve, reject) => {
    if (!kokoroWorker) {
      reject(new Error('El motor Kokoro se cerró antes de sintetizar la frase. Volvé a intentar.'));
      return;
    }
    const id = ++kokoroRequestId;
    const pending = { resolve, reject, timer: null };
    pending.timer = setTimeout(() => {
      if (!kokoroPendingRequests.has(id)) return;
      kokoroPendingRequests.delete(id);
      const error = new Error('Kokoro no respondió en 150 segundos al sintetizar esta frase.');
      reject(error);
      failKokoroWorker(error);
    }, KOKORO_REQUEST_TIMEOUT_MS);
    kokoroPendingRequests.set(id, pending);
    try {
      kokoroWorker.postMessage({ type: 'synthesize', id, text, voiceId });
    } catch (error) {
      clearKokoroPendingTimer(pending);
      kokoroPendingRequests.delete(id);
      reject(new Error('No se pudo enviar el texto al motor Kokoro: ' + (error.message || error)));
    }
  });
}

function parseDialogueLines(text, defaultSpeaker = 'female') {
  const lines = String(text || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const output = [];
  for (const line of lines) {
    const match = line.match(/^(?:\[?(HOMBRE|MUJER|EXPLORADOR|EXPLORADORA)\]?\s*[:：-])\s*(.*)$/i);
    const speaker = match ? (/HOMBRE|EXPLORADOR/i.test(match[1]) ? 'male' : 'female') : defaultSpeaker;
    const body = (match ? match[2] : line).trim();
    for (const sentence of splitVoiceSentences(body)) output.push({ text: sentence, speaker });
  }
  return output;
}

function splitVoiceSentences(text) {
  return String(text || '').match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((part) => part.trim()).filter(Boolean) || [];
}

function refreshSceneCaptionTiming(scene, duration) {
  const cues = (scene.captions || []).filter((cue) => cue.text?.trim());
  if (!cues.length) return;
  const totalWeight = cues.reduce((sum, cue) => sum + Math.max(1, cue.text.length), 0);
  let cursor = .06;
  scene.captions = cues.map((cue, index) => {
    const weight = Math.max(1, cue.text.length);
    const span = Math.max(.4, (duration - .12) * weight / totalWeight);
    const start = cursor;
    const end = index === cues.length - 1 ? Math.max(start + .25, duration - .03) : Math.min(duration - .03, start + span);
    cursor = end + .03;
    return { start, end, text: cue.text };
  });
}

const NARRATION_CACHE_DB = 'isle-survivors-studio-narration-cache';
const NARRATION_CACHE_STORE = 'tracks';
let narrationCacheDbPromise = null;

function openNarrationCache() {
  if (!window.indexedDB) return Promise.resolve(null);
  if (!narrationCacheDbPromise) {
    narrationCacheDbPromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(NARRATION_CACHE_DB, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(NARRATION_CACHE_STORE)) db.createObjectStore(NARRATION_CACHE_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('No se pudo abrir la caché de narraciones.'));
      request.onblocked = () => reject(new Error('La caché de narraciones está bloqueada por otra pestaña.'));
    }).catch((error) => {
      narrationCacheDbPromise = null;
      console.warn('[Isle Survivors Studio narration cache]', error);
      return null;
    });
  }
  return narrationCacheDbPromise;
}

async function narrationCacheKeyForProject(project) {
  if (!window.crypto?.subtle || !window.TextEncoder) return '';
  const signature = {
    engine: 'kokoro-82m-dialogue-v5-spanish-voices-only',
    scenes: (project?.scenes || []).map((scene) => ({
      id: String(scene.id || ''),
      text: String(scene.voiceText || '').trim(),
      voiceSpeaker: scene.voiceSpeaker || 'female',
      femaleVoiceId: scene.femaleVoiceId || 'ef_dora',
      maleVoiceId: scene.maleVoiceId || 'em_alex',
      duration: Math.max(1, Math.min(90, Number(scene.duration) || 1))
    }))
  };
  const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(signature)));
  return 'kokoro-82m-dialogue-v5-spanish-voices-only:' + Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function readNarrationCache(key) {
  if (!key) return null;
  try {
    const db = await openNarrationCache();
    if (!db) return null;
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(NARRATION_CACHE_STORE, 'readonly');
      const request = transaction.objectStore(NARRATION_CACHE_STORE).get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error('No se pudo leer la narración guardada.'));
      transaction.onabort = () => reject(transaction.error || new Error('Se interrumpió la lectura de narración.'));
    });
  } catch (error) {
    console.warn('[Isle Survivors Studio narration cache read]', error);
    return null;
  }
}

async function writeNarrationCache(key, entry) {
  if (!key || !entry?.blob) return false;
  try {
    const db = await openNarrationCache();
    if (!db) return false;
    await new Promise((resolve, reject) => {
      const transaction = db.transaction(NARRATION_CACHE_STORE, 'readwrite');
      transaction.objectStore(NARRATION_CACHE_STORE).put(entry, key);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error('No se pudo guardar la narración.'));
      transaction.onabort = () => reject(transaction.error || new Error('Se interrumpió el guardado de narración.'));
    });
    return true;
  } catch (error) {
    console.warn('[Isle Survivors Studio narration cache write]', error);
    return false;
  }
}

async function generateNarrationTrack() {
  const scenes = state.project?.scenes || [];
  const items = scenes.map((scene, index) => ({ scene, index, text: String(scene.voiceText || '').trim() })).filter((item) => item.text);
  if (!items.length) throw new Error('Todavía no hay texto de narración en las escenas.');

  // Reutilizá el WAV si el guion y la duración base de las escenas no cambiaron.
  const cacheKey = await narrationCacheKeyForProject(state.project);
  const cached = cacheKey ? await readNarrationCache(cacheKey) : null;
  const cachedScenesMatch = cached?.blob instanceof Blob &&
    Array.isArray(cached.scenes) &&
    cached.scenes.length === scenes.length &&
    cached.scenes.every((saved, index) => saved.id === scenes[index]?.id);
  if (cachedScenesMatch) {
    cached.scenes.forEach((saved, index) => {
      scenes[index].duration = Number(saved.duration) || scenes[index].duration;
      scenes[index].captions = Array.isArray(saved.captions) ? saved.captions : [];
    });
    if (state.audioUrls.narration) URL.revokeObjectURL(state.audioUrls.narration);
    state.audioUrls.narration = makeUrl(cached.blob);
    state.audioFiles.narration = new File([cached.blob], 'narracion-espanol.wav', { type: 'audio/wav' });
    if (ui.ttsNarrationPlayer) {
      ui.ttsNarrationPlayer.pause();
      ui.ttsNarrationPlayer.src = state.audioUrls.narration;
      ui.ttsNarrationPlayer.classList.remove('hidden');
      ui.ttsNarrationPlayer.load();
    }
    state.project.audio.narration = 'generated:narracion-espanol.wav';
    ui.narrationLabel.textContent = 'Diálogos · Kokoro Dora + Alex (español)';
    if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'Diálogos recuperados de la caché local · Dora + Alex · ' + Math.round(cached.blob.size / 1024) + ' KB.';
    status(state.project.title, 'Voz recuperada de caché local · no hace falta volver a sintetizarla.');
    return true;
  }

  const tts = await getSpanishTtsPipeline();
  const totalSentences = items.reduce((sum, item) => sum + Math.max(1, parseDialogueLines(item.text, item.scene.voiceSpeaker).length), 0);
  const segments = [];
  let completedSentences = 0;
  let sampleRate = 22050;

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const sentences = parseDialogueLines(item.text, item.scene.voiceSpeaker);
    const sentenceParts = [];
    const captions = [];
    let sceneSampleCount = 0;
    status('Generando diálogos · escena ' + (i + 1) + ' de ' + items.length, 'Kokoro alterna las voces del explorador y la exploradora, y sincroniza los subtítulos.');

    for (let j = 0; j < sentences.length; j++) {
      const speakerName = KOKORO_SPEAKER_NAMES[sentences[j].speaker] || 'Exploradora';
      const voiceId = getSceneVoiceId(item.scene, sentences[j].speaker);
      const sentenceLabel = speakerName + ' · frase ' + (completedSentences + 1) + ' de ' + totalSentences;
      const sentencePercent = 10 + (completedSentences / totalSentences) * 82;
      updateProgress(sentenceLabel, sentencePercent);
      if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = sentenceLabel + ' · sintetizando audio…';
      if (ui.play && !state.playing) ui.play.textContent = speakerName + ' · frase ' + (completedSentences + 1) + '/' + totalSentences;
      if (ui.previewAudioStatus && !state.playing) ui.previewAudioStatus.textContent = sentenceLabel + ' · sintetizando audio…';
      const output = await tts(sentences[j].text, voiceId);
      const audio = output?.audio;
      if (!audio || !audio.length) throw new Error('El modelo no devolvió audio para la frase ' + (j + 1) + ' de la escena ' + (item.index + 1) + '.');
      const samples = audio instanceof Float32Array ? audio : Float32Array.from(audio);
      sampleRate = Number(output.sampling_rate) || sampleRate;

      const startTime = sceneSampleCount / sampleRate;
      sentenceParts.push(samples);
      sceneSampleCount += samples.length;
      captions.push({ start: startTime, end: sceneSampleCount / sampleRate, text: sentences[j].text });

      if (j < sentences.length - 1) {
        const pause = new Float32Array(Math.round(sampleRate * .14));
        sentenceParts.push(pause);
        sceneSampleCount += pause.length;
      }
      completedSentences++;
      await new Promise((resolve) => setTimeout(resolve, 0));
    }

    const sceneSamples = new Float32Array(sceneSampleCount);
    let sceneOffset = 0;
    for (const part of sentenceParts) {
      sceneSamples.set(part, sceneOffset);
      sceneOffset += part.length;
    }
    const spokenSeconds = sceneSampleCount / sampleRate;
    item.scene.duration = Math.max(Number(item.scene.duration) || 1, spokenSeconds + .42);
    item.scene.captions = captions;
    segments.push({ index: item.index, samples: sceneSamples, sampleRate });
  }

  const totalSamples = Math.ceil((totalDuration() + .8) * sampleRate);
  const mixed = new Float32Array(totalSamples);
  for (const segment of segments) {
    const offset = Math.round(sceneStart(segment.index) * sampleRate);
    for (let i = 0; i < segment.samples.length && offset + i < mixed.length; i++) {
      mixed[offset + i] += segment.samples[i] * .88;
    }
  }
  const blob = encodeMonoWav(mixed, sampleRate);
  // Guardá el audio y los tiempos exactos para que las próximas aperturas sean inmediatas.
  if (cacheKey) {
    const cacheEntry = {
      blob,
      scenes: scenes.map((scene) => ({
        id: scene.id,
        duration: scene.duration,
        captions: JSON.parse(JSON.stringify(scene.captions || []))
      }))
    };
    void writeNarrationCache(cacheKey, cacheEntry);
  }
  if (state.audioUrls.narration) URL.revokeObjectURL(state.audioUrls.narration);
  state.audioUrls.narration = makeUrl(blob);
  state.audioFiles.narration = new File([blob], 'narracion-espanol.wav', { type: 'audio/wav' });
  if (ui.ttsNarrationPlayer) { ui.ttsNarrationPlayer.pause(); ui.ttsNarrationPlayer.src = state.audioUrls.narration; ui.ttsNarrationPlayer.classList.remove('hidden'); ui.ttsNarrationPlayer.load(); }
  if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'Diálogos generados · Kokoro Dora + Alex · ' + Math.round(blob.size / 1024) + ' KB · tocá reproducir para escuchar.';
  state.project.audio.narration = 'generated:narracion-espanol.wav';
  ui.narrationLabel.textContent = 'Diálogos · Kokoro Dora + Alex (español)';
  return true;
}

function ensureMusicTrack() {
  if (!state.project || state.audioFiles.music) return;
  const music = createOriginalMusic(totalDuration());
  if (state.audioUrls.music) URL.revokeObjectURL(state.audioUrls.music);
  state.audioUrls.music = makeUrl(music);
  state.audioFiles.music = new File([music], 'banda-sonora-original.wav', { type: 'audio/wav' });
  state.project.audio.music = 'generated:banda-sonora-original.wav';
  ui.musicLabel.textContent = 'Banda sonora original · generada';
}


const TTS_LAB_STORAGE_KEY = 'isle-survivors-tts-voice-profiles-v1';
const TTS_LAB_DEFAULTS = { rate: 1, tone: 0, volume: 100, compression: 25 };
const TTS_LAB_NAMES = { ef_dora: 'Dora', em_alex: 'Alex', em_santa: 'Santa' };
function readTtsLabProfiles() {
  try { return JSON.parse(localStorage.getItem(TTS_LAB_STORAGE_KEY) || '{}'); } catch { return {}; }
}
function saveTtsLabProfile(voiceId, profile) {
  const profiles = readTtsLabProfiles(); profiles[voiceId] = profile;
  try { localStorage.setItem(TTS_LAB_STORAGE_KEY, JSON.stringify(profiles)); } catch {}
}
function updateTtsLabLabels(card) {
  const profile = {};
  card.querySelectorAll('[data-setting]').forEach((input) => {
    const key = input.dataset.setting, value = Number(input.value); profile[key] = value;
    const output = card.querySelector('[data-value="' + key + '"]');
    if (!output) return;
    if (key === 'rate') output.textContent = value.toFixed(2) + '×';
    else if (key === 'volume') output.textContent = Math.round(value) + '%';
    else if (key === 'tone') output.textContent = value < -.1 ? 'Cálido' : value > .1 ? 'Brillante' : 'Neutro';
    else output.textContent = value < 20 ? 'Suave' : value < 65 ? 'Medio' : 'Fuerte';
  });
  saveTtsLabProfile(card.dataset.voiceCard, profile);
}
function applyTtsLabProcessing(input, sampleRate, profile) {
  const rate = Math.max(.82, Math.min(1.22, Number(profile.rate) || 1));
  const output = new Float32Array(Math.max(1, Math.floor(input.length / rate)));
  for (let i = 0; i < output.length; i++) {
    const position = i * rate, left = Math.floor(position), fraction = position - left;
    const a = input[Math.min(left, input.length - 1)] || 0, b = input[Math.min(left + 1, input.length - 1)] || 0;
    output[i] = a + (b - a) * fraction;
  }
  const tone = Math.max(-1, Math.min(1, Number(profile.tone) || 0));
  const volume = Math.max(.5, Math.min(1.3, (Number(profile.volume) || 100) / 100));
  const compression = Math.max(0, Math.min(1, (Number(profile.compression) || 0) / 100));
  const cutoff = tone < 0 ? 10500 - Math.abs(tone) * 7200 : 10500;
  const rc = 1 / (2 * Math.PI * Math.max(1200, cutoff)), alpha = (1 / sampleRate) / (rc + 1 / sampleRate);
  let filtered = 0, peak = 0;
  for (let i = 0; i < output.length; i++) {
    filtered += alpha * (output[i] - filtered);
    let sample = tone < 0 ? filtered : output[i] + (output[i] - filtered) * tone * .45;
    sample *= volume;
    if (compression > 0) { const drive = 1 + compression * 5; sample = Math.tanh(sample * drive) / Math.tanh(drive); }
    output[i] = sample; peak = Math.max(peak, Math.abs(sample));
  }
  if (peak > .99) { const gain = .99 / peak; for (let i = 0; i < output.length; i++) output[i] *= gain; }
  return output;
}
function initTtsVoiceLab() {
  document.querySelectorAll('[data-voice-card]').forEach((card) => {
    const voiceId = card.dataset.voiceCard, saved = { ...TTS_LAB_DEFAULTS, ...(readTtsLabProfiles()[voiceId] || {}) };
    card.querySelectorAll('[data-setting]').forEach((input) => {
      input.value = String(saved[input.dataset.setting]);
      input.addEventListener('input', () => updateTtsLabLabels(card));
    });
    updateTtsLabLabels(card);
    const button = card.querySelector('[data-generate-voice]');
    button.addEventListener('click', async () => {
      const phrase = String($('ttsLabText')?.value || '').trim(), statusEl = card.querySelector('[data-status]');
      const player = card.querySelector('[data-player]'), download = card.querySelector('[data-download]');
      if (!phrase) { statusEl.textContent = 'Escribí un texto para generar la muestra.'; return; }
      button.disabled = true; button.textContent = 'Generando audio…';
      statusEl.textContent = 'Preparando motor Kokoro…';
      try {
        const pipeline = await getSpanishTtsPipeline();
        statusEl.textContent = 'Sintetizando ' + TTS_LAB_NAMES[voiceId] + '…';
        const result = await pipeline(phrase, voiceId);
        const source = result.audio instanceof Float32Array ? result.audio : Float32Array.from(result.audio || []);
        const sampleRate = Number(result.sampling_rate) || 24000, profile = { ...TTS_LAB_DEFAULTS };
        card.querySelectorAll('[data-setting]').forEach((input) => { profile[input.dataset.setting] = Number(input.value); });
        const processed = applyTtsLabProcessing(source, sampleRate, profile), blob = encodeMonoWav(processed, sampleRate);
        if (player.src.startsWith('blob:')) URL.revokeObjectURL(player.src);
        const url = URL.createObjectURL(blob); player.src = url; player.classList.remove('hidden'); player.load();
        download.href = url; download.download = 'kokoro-' + voiceId + '-es.wav'; download.classList.remove('hidden');
        statusEl.textContent = 'Muestra lista · ' + Math.round(blob.size / 1024) + ' KB · escuchá o descargá el WAV.';
        download.textContent = '↓ Descargar ' + TTS_LAB_NAMES[voiceId] + '.wav';
      } catch (error) {
        console.error('[TTS voice lab]', voiceId, error); statusEl.textContent = 'Error: ' + (error.message || String(error));
      } finally { button.disabled = false; button.textContent = '▶ Generar ' + TTS_LAB_NAMES[voiceId]; }
    });
  });
}
initTtsVoiceLab();

async function generateTtsSample() {
  if (!state.project || state.audioGenerating) return;
  const scene = selectedScene();
  const text = String(scene?.voiceText || '').trim();
  if (!text) {
    status('La escena no tiene texto para TTS', 'Seleccioná una escena y completá el campo de narración.');
    return;
  }
  ui.testTts.disabled = true;
  ui.testTts.textContent = 'Generando muestra…';
  try {
    status('Generando muestra TTS · Kokoro', 'Generando la voz asignada a la escena o alternando HOMBRE:/MUJER: en cada línea.');
    const tts = await getSpanishTtsPipeline();
    const dialogue = parseDialogueLines(text, scene.voiceSpeaker || 'female');
    const sampleParts = []; let sampleLength = 0; let sampleRate = 22050;
    for (let i = 0; i < dialogue.length; i++) {
      const voiceId = getSceneVoiceId(scene, dialogue[i].speaker);
      const outputPart = await tts(dialogue[i].text, voiceId);
      const samples = outputPart.audio instanceof Float32Array ? outputPart.audio : Float32Array.from(outputPart.audio || []);
      sampleRate = Number(outputPart.sampling_rate) || sampleRate; sampleParts.push(samples); sampleLength += samples.length;
      if (i < dialogue.length - 1) { const pause = new Float32Array(Math.round(sampleRate * .18)); sampleParts.push(pause); sampleLength += pause.length; }
    }
    const joined = new Float32Array(sampleLength); let sampleOffset = 0;
    for (const part of sampleParts) { joined.set(part, sampleOffset); sampleOffset += part.length; }
    const output = { audio: joined, sampling_rate: sampleRate };
    const blob = encodeMonoWav(output.audio, Number(output.sampling_rate) || 22050);
    if (ui.ttsSamplePlayer.src.startsWith('blob:')) URL.revokeObjectURL(ui.ttsSamplePlayer.src);
    ui.ttsSamplePlayer.src = makeUrl(blob);
    ui.ttsSamplePlayer.classList.remove('hidden');
    ui.ttsSamplePlayer.load();
    const selectedVoices = [...new Set(dialogue.map((line) => KOKORO_VOICE_NAMES[getSceneVoiceId(scene, line.speaker)] || 'Kokoro'))].join(' + ');
    status('Muestra TTS lista · ' + selectedVoices, 'Escuchá la muestra y cambiá las voces de cada personaje para compararlas.');
  } catch (error) {
    console.error('[Isle Survivors Studio TTS sample]', error);
    status('No se pudo generar la muestra TTS', error.message || 'Revisá la conexión y volvé a intentar.');
  } finally {
    ui.testTts.disabled = false;
    ui.testTts.textContent = '▶ Generar muestra TTS';
  }
}

async function prepareAutomaticAudio(forceNarration = false) {
  if (!state.project || state.audioGenerating) return;
  state.audioGenerating = true;
  pausePreview();
  refreshPreviewPlaybackControl();
  ui.export.disabled = true;
  ui.saveProject.disabled = true;
  ui.regenNarration.disabled = true;
  if (ui.testTts) ui.testTts.disabled = true;
  let narrationError = '';
  try {
    if (forceNarration || !state.audioFiles.narration) {
      await generateNarrationTrack();
    }
  } catch (error) {
    narrationError = error.message || 'motor TTS no disponible';
    console.error('[Isle Survivors Studio TTS]', error);
    ui.narrationLabel.textContent = 'ERROR TTS · ' + narrationError;
    if (ui.ttsNarrationStatus) ui.ttsNarrationStatus.textContent = 'No se pudo generar la voz: ' + narrationError;
  }
  try {
    ensureMusicTrack();
  } catch (error) {
    console.warn('[Isle Survivors Studio music]', error);
    ui.musicLabel.textContent = 'Música pendiente';
  }
  state.currentTime = 0;
  ui.progress.classList.add('hidden');
  state.audioGenerating = false;
  ui.regenNarration.disabled = false;
  if (ui.testTts) ui.testTts.disabled = false;
  ui.regenNarration.textContent = state.audioFiles.narration ? '↻ Regenerar diálogos' : '↻ Reintentar diálogos';
  renderAll();
  const hasNarration = Boolean(state.audioFiles.narration);
  if (ui.ttsNarrationPlayer) ui.ttsNarrationPlayer.classList.toggle('hidden', !hasNarration);
  const hasMusic = Boolean(state.audioFiles.music);
  const pieces = [state.project.scenes.length + ' escenas listas', hasNarration ? 'voz generada' : 'voz pendiente', hasMusic ? 'música original lista' : 'música pendiente'];
  status(state.project.title, hasNarration ? pieces.join(' · ') + ' · editá y exportá el MP4' : 'TTS no generado: ' + (narrationError || 'probá generar nuevamente la voz Kokoro.'));
}

function safeFilename(value) {
  return String(value || 'isle-survivors-studio-video').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9-_]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 65) || 'isle-survivors-studio-video';
}
async function downloadEditedProject() {
  if (!state.project?.scenes.length || state.audioGenerating) return;
  if (!JSZip) JSZip = (await import('jszip')).default;
  const zip = new JSZip(), manifest = JSON.parse(JSON.stringify(state.project));
  for (let i = 0; i < manifest.scenes.length; i++) {
    const original = state.project.scenes[i];
    const blob = original.asset ? state.assetBlobs.get(original.asset) : null;
    if (!blob) continue;
    const ext = extensionFor(original.asset, blob.type, 'jpg');
    const path = 'assets/scene-' + String(i + 1).padStart(2, '0') + '.' + ext;
    zip.file(path, blob); manifest.scenes[i].asset = path;
  }
  for (const key of ['narration', 'music']) {
    const blob = state.audioFiles[key];
    if (!blob) { manifest.audio[key] = ''; continue; }
    const ext = extensionFor(blob.name || '', blob.type, 'mp3');
    const path = 'audio/' + key + '.' + ext;
    zip.file(path, blob); manifest.audio[key] = path;
  }
  zip.file('project.json', JSON.stringify(manifest, null, 2));
  status('Empaquetando proyecto editado…', 'Guardando escenas, subtítulos y recursos.');
  ui.saveProject.disabled = true;
  try {
    const output = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 3 } });
    const url = URL.createObjectURL(output), link = document.createElement('a');
    link.href = url; link.download = safeFilename(manifest.title) + '-isle-survivors-studio-project.zip'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    status('Proyecto editado guardado', Math.round(output.size / 1048576 * 10) / 10 + ' MB · paquete ZIP');
  } finally { ui.saveProject.disabled = false; }
}
function extensionFor(path, mime, fallback) {
  const fromPath = String(path || '').match(/\.([a-z0-9]{2,5})(?:$|\?)/i)?.[1]?.toLowerCase();
  if (fromPath) return fromPath;
  const fromMime = String(mime || '').split('/')[1]?.split(';')[0]?.toLowerCase();
  const normalized = ({ jpeg: 'jpg', quicktime: 'mov', mpeg: 'mp3', 'x-wav': 'wav' })[fromMime] || fromMime;
  return normalized && /^[a-z0-9]{2,5}$/.test(normalized) ? normalized : fallback;
}
function renderVersionComparison() {
  if (!ui.versionComparison || !ui.versionCards || !state.renderedVersions.length) return;
  const labels = {
    cinematic: { title: '3D cinematográfico', detail: 'Escenas Three.js, profundidad y cámara 3D', chip: 'VERSIÓN 3D' },
    'pixel-8bit': { title: 'Pixel Art 8-bit', detail: 'Escenas 2D originales, sprites y animación retro', chip: 'VERSIÓN 2D' }
  };
  ui.versionCards.innerHTML = state.renderedVersions.map((item) => {
    const info = labels[item.style];
    const selected = item.style === state.selectedOutputStyle;
    return '<article class="version-card' + (selected ? ' selected' : '') + '" data-version-card="' + item.style + '">' +
      '<div class="version-card-heading"><span>' + info.chip + '</span><strong>' + info.title + '</strong></div>' +
      '<p>' + info.detail + '</p>' +
      '<video controls playsinline preload="metadata" src="' + item.url + '"></video>' +
      '<div class="version-card-actions"><button type="button" class="studio-secondary" data-pick-version="' + item.style + '">' + (selected ? '✓ Elegida' : 'Elegir esta versión') + '</button>' +
      '<button type="button" class="studio-secondary" data-download-version="' + item.style + '">Descargar MP4</button></div></article>';
  }).join('');
  ui.versionCards.querySelectorAll('[data-pick-version]').forEach((button) => {
    button.addEventListener('click', () => chooseRenderedVersion(button.dataset.pickVersion));
  });
  ui.versionCards.querySelectorAll('[data-download-version]').forEach((button) => {
    button.addEventListener('click', () => downloadRenderedVersion(button.dataset.downloadVersion));
  });
  const comparisonTitle = ui.versionComparison.querySelector('.version-comparison-heading h3');
  const comparisonCopy = ui.versionComparison.querySelector('.version-comparison-heading p');
  if (comparisonTitle) comparisonTitle.textContent = state.renderedVersions.length > 1 ? '¿Cuál versión te gusta más?' : 'Tu video está listo';
  if (comparisonCopy) comparisonCopy.textContent = state.renderedVersions.length > 1
    ? 'Las dos versiones comparten guion, narración y música, pero cada una fue construida con su propio motor visual.'
    : 'Render independiente completado con el estilo seleccionado, la narración y la música sincronizadas.';
  ui.versionComparison.classList.remove('hidden');
  const chosen = labels[state.selectedOutputStyle] || labels['pixel-8bit'];
  ui.selectedVersionLabel.textContent = 'Versión elegida: ' + chosen.title;
}
function chooseRenderedVersion(style) {
  if (!state.renderedVersions.some((item) => item.style === style)) return;
  state.selectedOutputStyle = style;
  renderVersionComparison();
}
function downloadRenderedVersion(style) {
  const item = state.renderedVersions.find((version) => version.style === style);
  if (!item) return;
  const link = document.createElement('a');
  link.href = item.url;
  link.download = item.filename;
  link.click();
}
async function exportProject() {
  if (!state.project?.scenes.length || state.exporting || state.audioGenerating) return;
  if (hasNarrationText() && !hasReadyNarration()) {
    status('Falta la narración TTS', 'Generá la voz antes de renderizar para evitar un MP4 sin audio.');
    return;
  }
  stopPreview();
  state.exporting = true;
  ui.export.disabled = true;
  ui.saveProject.disabled = true;
  ui.progress.classList.remove('hidden');
  const variants = state.exportMode === 'both'
    ? [
        { style: 'cinematic', filename: safeFilename(state.project.title) + '-3D-cinematografico.mp4' },
        { style: 'pixel-8bit', filename: safeFilename(state.project.title) + '-Pixel-Art-8bit.mp4' }
      ]
    : [{
        style: state.project.visualStyle === 'cinematic' ? 'cinematic' : 'pixel-8bit',
        filename: safeFilename(state.project.title) + (state.project.visualStyle === 'cinematic' ? '-3D-cinematografico.mp4' : '-Pixel-Art-8bit.mp4')
      }];
  const segment = 94 / variants.length;
  updateProgress(variants.length > 1 ? 'Preparando las dos producciones…' : 'Preparando render ' + (variants[0].style === 'cinematic' ? '3D' : 'Pixel Art') + '…', 2);
  status(variants.length > 1 ? 'Produciendo dos versiones' : 'Renderizando estilo seleccionado',
    variants.length > 1
      ? 'Dos motores independientes · mismo guion, narración y música.'
      : 'Un solo motor visual · guion, narración y música sincronizados.');
  state.renderedVersions.forEach((item) => { try { URL.revokeObjectURL(item.url); } catch {} });
  state.renderedVersions = [];
  ui.versionComparison?.classList.add('hidden');
  let ffmpeg = null;
  try {
    await document.fonts.ready;
    ffmpeg = await getFFmpeg();
    for (let index = 0; index < variants.length; index++) {
      const variant = variants[index];
      const base = 3 + index * segment;
      const recordSpan = segment * .70;
      const webm = await recordCanvas(variant.style, base, recordSpan);
      if (!webm?.size) throw new Error('No se generó el video ' + variant.style + '.');
      const conversionStart = base + recordSpan;
      const conversionSpan = segment - recordSpan;
      state.ffmpegProgressStart = conversionStart;
      state.ffmpegProgressSpan = conversionSpan;
      updateProgress('Convirtiendo ' + (variant.style === 'pixel-8bit' ? 'Pixel Art 2D' : '3D cinematográfico') + ' a MP4…', conversionStart);
      const inputName = 'isle-survivors-studio-scene-render.webm';
      const outputName = 'isle-survivors-studio-final-output.mp4';
      try { await ffmpeg.deleteFile(inputName); } catch {}
      try { await ffmpeg.deleteFile(outputName); } catch {}
      await ffmpeg.writeFile(inputName, await fetchFileFn(webm));
      await ffmpeg.exec([
        '-i', inputName,
        '-map', '0:v:0',
        '-map', '0:a?',
        '-c:v', 'libx264',
        '-preset', 'ultrafast',
        '-crf', '22',
        '-r', '30',
        '-pix_fmt', 'yuv420p',
        '-c:a', 'aac',
        '-b:a', '192k',
        '-movflags', '+faststart',
        outputName
      ]);
      const result = await ffmpeg.readFile(outputName);
      if (!result?.length) throw new Error('FFmpeg terminó sin producir el MP4 ' + variant.style + '.');
      const blob = new Blob([result], { type: 'video/mp4' });
      state.renderedVersions.push({
        style: variant.style, blob, url: URL.createObjectURL(blob),
        filename: variant.filename, size: blob.size
      });
      try { await ffmpeg.deleteFile(inputName); } catch {}
      try { await ffmpeg.deleteFile(outputName); } catch {}
      updateProgress(index === variants.length - 1 ? 'Finalizando MP4…' : 'Primera versión lista · continúa el segundo motor…', base + segment);
    }
    state.selectedOutputStyle = state.project.visualStyle === 'cinematic' ? 'cinematic' : 'pixel-8bit';
    if (!state.renderedVersions.some((item) => item.style === state.selectedOutputStyle)) {
      state.selectedOutputStyle = state.renderedVersions[0].style;
    }
    renderVersionComparison();
    renderFrame(state.currentTime);
    const totalMb = state.renderedVersions.reduce((sum, item) => sum + item.size, 0) / 1048576;
    updateProgress(variants.length > 1 ? 'Dos versiones renderizadas' : 'MP4 renderizado', 100);
    status(variants.length > 1 ? 'Elegí la versión que más te guste' : 'Tu video está listo',
      state.renderedVersions.length + ' MP4 · ' + totalMb.toFixed(1) + ' MB.');
    ui.versionComparison?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (error) {
    console.error(error);
    if (state.renderedVersions.length) renderVersionComparison();
    status('La producción quedó incompleta', error.message || 'Error durante el renderizado.');
    alert('No se pudo completar el renderizado: ' + (error.message || 'error desconocido'));
  } finally {
    state.renderStyleOverride = null;
    state.ffmpegProgressStart = 72;
    state.ffmpegProgressSpan = 27;
    state.exporting = false;
    ui.export.disabled = !state.project?.scenes.length || (hasNarrationText() && !state.audioFiles.narration);
    ui.saveProject.disabled = !state.project?.scenes.length;
    renderFrame(state.currentTime);
  }
}
ui.input.addEventListener('change', (event) => loadProjectFile(event.target.files?.[0]));
ui.visualStyle?.addEventListener('change', () => {
  if (!state.project) return;
  state.project.visualStyle = ui.visualStyle.value === 'pixel-8bit' ? 'pixel-8bit' : 'cinematic';
  state.selectedOutputStyle = state.project.visualStyle;
  renderFrame(state.currentTime);
  updateExportButtonLabel();
  status(state.project.title, state.project.visualStyle === 'pixel-8bit'
    ? 'Vista previa: motor 2D Pixel Art nativo, con escenas independientes.'
    : 'Vista previa: motor 3D cinematográfico con Three.js.');
});
ui.outputMode?.addEventListener('change', () => {
  state.exportMode = ui.outputMode.value === 'both' ? 'both' : 'selected';
  updateExportButtonLabel();
});
ui.template?.addEventListener('click', downloadTemplate);
ui.add.addEventListener('click', () => addScene('image'));
ui.play.addEventListener('click', () => state.playing ? pausePreview() : playPreview());
ui.stop.addEventListener('click', () => { stopPreview(); state.currentTime = 0; renderFrame(0); });
ui.scrubber.addEventListener('input', () => {
  pausePreview();
  state.currentTime = Number(ui.scrubber.value);
  renderFrame(state.currentTime);
});
ui.kind.addEventListener('change', async () => {
  const kind = ui.kind.value;
  if (kind === 'three') await prepareThree();
  patchSelected({ kind });
  updateInspector();
});
ui.duration.addEventListener('change', () => {
  const scene = selectedScene();
  if (!scene) return;
  const duration = Math.max(1, Math.min(90, Number(ui.duration.value) || 5));
  patchSelected({ duration });
  ui.duration.value = duration;
  ui.total.textContent = formatClock(totalDuration());
});
ui.title.addEventListener('input', () => patchSelected({ title: ui.title.value }));
ui.subtitle.addEventListener('input', () => patchSelected({ subtitle: ui.subtitle.value }));
ui.voiceSpeaker?.addEventListener('change', () => {
  invalidateGeneratedNarration();
  patchSelected({ voiceSpeaker: ui.voiceSpeaker.value });
});
ui.femaleVoice?.addEventListener('change', () => {
  invalidateGeneratedNarration();
  patchSelected({ femaleVoiceId: ui.femaleVoice.value });
});
ui.maleVoice?.addEventListener('change', () => {
  invalidateGeneratedNarration();
  patchSelected({ maleVoiceId: ui.maleVoice.value });
});
ui.voiceText.addEventListener('input', () => {
  invalidateGeneratedNarration();
  patchSelected({ voiceText: ui.voiceText.value });
});
ui.testTts?.addEventListener('click', generateTtsSample);
ui.regenNarration.addEventListener('click', async () => {
  if (!state.project || state.audioGenerating) return;
  await prepareAutomaticAudio(true);
});
ui.captions.addEventListener('change', () => {
  const scene = selectedScene();
  if (!scene) return;
  scene.captions = parseCaptions(ui.captions.value, scene.duration);
  renderFrame(state.currentTime);
  status(state.project.title, 'Subtítulos sincronizados actualizados.');
});
ui.transition.addEventListener('change', () => patchSelected({ transition: ui.transition.value }));
ui.kicker.addEventListener('input', () => patchSelected({ kicker: ui.kicker.value }));
ui.accent.addEventListener('input', () => patchSelected({ accent: ui.accent.value }));
ui.preset.addEventListener('change', () => {
  state.threeWorld = null;
  patchSelected({ preset: ui.preset.value });
});
ui.assetInput.addEventListener('change', (event) => selectAsset(event.target.files?.[0]));
ui.narrationInput.addEventListener('change', (event) => addAudioInput('narration', event.target.files?.[0]));
ui.musicInput.addEventListener('change', (event) => addAudioInput('music', event.target.files?.[0]));
ui.musicVolume.addEventListener('input', () => {
  if (state.project) state.project.audio.musicVolume = Number(ui.musicVolume.value);
  if (state.previewAudio.music) state.previewAudio.music.volume = Number(ui.musicVolume.value);
  ui.musicVolumeLabel.textContent = Math.round(Number(ui.musicVolume.value) * 100) + '%';
});
document.querySelectorAll('[data-audio-trigger]').forEach((trigger) => {
  const activate = () => $(trigger.dataset.audioTrigger + 'Input').click();
  trigger.addEventListener('click', activate);
  trigger.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') activate(); });
});
ui.split.addEventListener('click', () => { pausePreview(); splitSelectedAtPlayhead(); });
ui.duplicate.addEventListener('click', () => { pausePreview(); duplicateSelectedScene(); });
ui.saveProject.addEventListener('click', downloadEditedProject);
ui.deleteScene.addEventListener('click', () => {
  if (!state.project) return;
  const index = state.project.scenes.findIndex((scene) => scene.id === state.selectedId);
  if (index < 0) return;
  const removed = state.project.scenes.splice(index, 1)[0];
  state.selectedId = state.project.scenes[Math.min(index, state.project.scenes.length - 1)]?.id || null;
  state.currentTime = Math.min(state.currentTime, Math.max(0, totalDuration() - .05));
  state.threeWorld = null;
  renderAll();
  status(state.project.title, 'Escena eliminada: ' + (removed.title || 'sin título'));
});
ui.export.addEventListener('click', exportProject);
ui.downloadChosenVersion?.addEventListener('click', () => downloadRenderedVersion(state.selectedOutputStyle));
document.querySelectorAll('.nav-item').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    const target = link.getAttribute('href');
    const showLegacy = target === '#legacyEditor';
    const showModels = target === '#modelLibrary';
    $('legacyEditor').classList.toggle('hidden', !showLegacy);
    $('sceneStudio').classList.toggle('hidden', showLegacy || showModels);
    $('modelLibrary')?.classList.toggle('hidden', !showModels && !showLegacy);
    $('pageHeading')?.classList.toggle('hidden', showLegacy);
    if (showLegacy) $('legacyEditor')?.scrollIntoView({ block: 'start' });
    else if (showModels) $('modelLibrary')?.scrollIntoView({ block: 'start' });
    else $('sceneStudio')?.scrollIntoView({ block: 'start' });
  });
});
const navLegacy = document.querySelector('.nav-item[href="#legacyEditor"]');
if (navLegacy) {
  navLegacy.addEventListener('click', () => {
    $('pageHeading')?.classList.add('hidden');
  });
}
renderAll();

// ChatGPT handoff: open a project directly from a URL, with no manual import.
// Defaults to the latest project published in this repository.
async function autoLoadSharedProject() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('project');
  const projectUrl = requested
    ? new URL(requested, window.location.origin).toString()
    : '/projects/latest.json';
  if (requested && !/^https:\/\//i.test(projectUrl) && new URL(projectUrl).origin !== window.location.origin) {
    status('Enlace de proyecto no válido', 'Solo se permiten proyectos del sitio o URLs HTTPS.');
    return;
  }
  try {
    status('Recibiendo producción de ChatGPT…', 'Cargando escenas y recursos automáticamente.');
    const response = await fetch(projectUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error('Todavía no hay un proyecto publicado en este enlace.');
    const manifest = await response.json();

    // Iniciá el motor mientras se descargan y preparan las escenas 3D y sus recursos.
    // Si el audio ya está guardado localmente, no descargues ni inicialices el modelo.
    const hasNarrationText = Array.isArray(manifest.scenes) && manifest.scenes.some((scene) => String(scene.voiceText || '').trim());
    if (hasNarrationText && !manifest.audio?.narration) {
      const key = await narrationCacheKeyForProject(manifest);
      const savedNarration = key ? await readNarrationCache(key) : null;
      if (!(savedNarration?.blob instanceof Blob)) {
        void ensureKokoroWorker().catch((error) => console.warn('[Isle Survivors Studio Kokoro warmup]', error));
      }
    }

    const projectFile = new File([JSON.stringify(manifest)], 'chatgpt-project.json', { type: 'application/json' });
    await loadProjectFile(projectFile);
    if (state.project) {
      const heading = document.querySelector('.page-heading');
      if (heading) heading.classList.add('hidden');
      document.querySelector('#sceneStudio')?.scrollIntoView({ block: 'start' });
      ui.narrationLabel.textContent = state.audioFiles.narration ? 'Diálogos listos' : 'Diálogos pendientes · Dora + Alex';
      ui.musicLabel.textContent = state.audioFiles.music ? 'Música lista' : 'Preparando música…';
      ui.regenNarration.textContent = state.audioFiles.narration ? '↻ Regenerar diálogos' : '▶ Generar diálogos';
      ensureMusicTrack();
      ui.musicVolume.value = String(state.project.audio.musicVolume);
      ui.musicVolumeLabel.textContent = Math.round(state.project.audio.musicVolume * 100) + '%';
      ui.export.disabled = !state.audioFiles.narration;
      status(state.project.title, 'Música original lista · preparando las voces de los protagonistas en segundo plano; podés seguir usando el editor.');
      void prepareAutomaticAudio(false);
    }
  } catch (error) {
    console.warn('[Isle Survivors Studio handoff]', error);
    status('No se pudo cargar la producción', error.message || 'Revisá que exista un proyecto publicado.');
  }
}
autoLoadSharedProject();

window.addEventListener('beforeunload', () => {
  revokeAssets();
  state.renderedVersions.forEach((item) => { try { URL.revokeObjectURL(item.url); } catch {} });
});
