# Isle Survivors Studio

Estudio cinematográfico dedicado a producir videos, Shorts y episodios de **Isle Survivors**.

## Funciones iniciales
- Biblioteca de modelos GLB originales.
- Visor 3D Three.js con rotación, zoom y encuadre.
- Selector para reproducir clips mediante `THREE.AnimationMixer`.
- Editor de escenas, timeline, narración TTS, audio, subtítulos y exportación heredados de TopFrame Studio.
- Procesamiento visual en el navegador.

## Modelos
Los recursos 3D se sirven desde `public/assets/models/`:
- `base-animations.glb` — personaje base con 14 clips.
- `skeleton-animations.glb` — esqueleto arquero con 14 clips.

Rutas:
- `/assets/models/base-animations.glb`
- `/assets/models/skeleton-animations.glb`

Catálogo: [public/assets/models/catalog.json](public/assets/models/catalog.json).

## Episodio piloto
**Episodio 001 — La primera prueba**: enfrentamiento de entrenamiento en la isla de práctica, antes de iniciar la mini serie de lore.

Guion y storyboard: [docs/episodes/episode-001-practice-island.md](docs/episodes/episode-001-practice-island.md).

## Desarrollo
- Node.js 20+
- `npm install`
- `npm run dev`
- `npm run build`

Deploy compatible con Vercel usando Vite. Los GLB se cargan desde el propio sitio y se procesan en Three.js dentro del navegador.
