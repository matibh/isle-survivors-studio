# Isle Survivors Studio

Estudio independiente para producir videos cinematográficos, Shorts y episodios de la serie de **Isle Survivors**.

Este repositorio no modifica el videojuego. Los modelos se mantienen aquí como una biblioteca de producción y se sirven desde `public/` para poder cargarlos en Three.js.

## Biblioteca 3D

Los modelos originales están organizados en `public/assets/models/`.

- `base-animations.glb`: personaje base con animaciones de movimiento y combate.
- `skeleton-animations.glb`: esqueleto arquero; incluye componentes de arco y flecha.

El catálogo completo de clips y metadatos está en [public/assets/models/catalog.json](public/assets/models/catalog.json).

## Rutas para Three.js

Al estar dentro de `public/`, Vite los sirve desde:

- `/assets/models/base-animations.glb`
- `/assets/models/skeleton-animations.glb`

Ejemplo:

```js
const loader = new GLTFLoader();
const character = await loader.loadAsync('/assets/models/base-animations.glb');
const skeleton = await loader.loadAsync('/assets/models/skeleton-animations.glb');
```

## Primer video: Isla de práctica

El primer video será una escena de acción autónoma en la isla de práctica, con el personaje base armado con espada y el esqueleto arquero. No contará todavía el origen del mundo ni revelará lore. La mini serie de lore se desarrollará después, en episodios conectados.

Ver [Episodio 001 — La primera prueba](docs/episodes/episode-001-practice-island.md).
