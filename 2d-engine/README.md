# SAMOEDRA 2D Animation Engine (Prototype 0.1)

A standalone, mobile-friendly browser prototype in `index.html`.

## Run
Open `2d-engine/index.html` in a modern browser (Chrome on Android recommended). No build step, account, API key, or external library is required.

## Current prototype
- Canvas-based 16:9 preview.
- Stickman and simple robot characters.
- Preset movement: idle, walk, run, jump, talk.
- Simple local Indonesian prompt parser that converts recognized action words into sequential scenes.
- Per-scene duration, background, character and action controls.
- Playback and browser-side canvas recording.

## Export limitation
The current export is **WebM**, using `canvas.captureStream()` and `MediaRecorder`. It is not MP4. Browser support and recording performance depend on the device/browser. Audio, detailed character rigging, lip-sync, AI prompt understanding and MP4 conversion are not implemented yet.

## Next engineering steps
1. Improve character rigs and movement blending.
2. Add scene editing and timeline scrubbing.
3. Add voice/audio track synchronization.
4. Add a tested MP4 export path where browser/device support allows it.
5. Connect an optional AI director; the baseline engine should remain usable without a paid API.
