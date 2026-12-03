# Isle Survivors Studio Project Format v1

This is the handoff format used by ChatGPT to deliver a fully produced video project to Isle Survivors Studio Studio. The user should not need to enter the concept again inside Isle Survivors Studio.

## ZIP layout

```
video-project.zip
├── project.json
├── assets/
│   ├── shot-01.jpg
│   └── historical-clip.mp4
└── audio/
    ├── narration.mp3
    └── music.mp3
```

## Manifest

```json
{
  "schema": "isle-survivors-project",
  "version": 1,
  "title": "The story of Minecraft",
  "format": "vertical-9:16",
  "fps": 30,
  "scenes": [
    {
      "id": "scene-01",
      "kind": "image",
      "duration": 5.2,
      "asset": "assets/shot-01.jpg",
      "sourceStart": 0,
      "kicker": "THE BEGINNING · 2009",
      "title": "A small prototype",
      "subtitle": "A context line above the subtitles.",
      "captions": [
        { "start": 0, "end": 2.3, "text": "Everything began with a small idea." },
        { "start": 2.3, "end": 5.2, "text": "A prototype that would change gaming." }
      ],
      "transition": "cut",
      "accent": "#a78bfa",
      "motion": "slow-zoom",
      "credit": "Creator or archive name",
      "sourceUrl": "https://example.org/source",
      "license": "CC BY 4.0"
    }
  ],
  "audio": {
    "narration": "audio/narration.mp3",
    "music": "audio/music.mp3",
    "musicVolume": 0.16
  }
}
```

## Scene types
- `image`: still image or video asset.
- `title`: designed title card.
- `graphic`: animated graphic card.
- `three`: realtime Three.js scene. Presets: `voxel-world`, `floating-cubes`, `abstract-orbit`.

## Editing rules
- Scene durations define cut points. Video clips can use `sourceStart` to define the source-media in point; splitting a clip advances the second half's source in point automatically.
- Captions are timed relative to each scene and use seconds.
- `transition` is `cut` or `fade`; default is a direct cut.
- In Isle Survivors Studio the user can preview the whole cut, edit text and captions, change durations, split/duplicate/reorder/delete scenes, replace media and adjust audio.
- Source URLs, credits and license data can travel with scene metadata.
