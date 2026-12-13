# SAMOEDRA 2D Animation Engine (Prototype 0.2)

A standalone, mobile-friendly browser prototype in `index.html`.

## Run
Open `index.html` from this directory in a modern browser (Chrome on Android recommended). No build step, account, API key, or external library is required.

## Current prototype
- Canvas-based 16:9 preview.
- Stickman and simple robot characters with articulated arm and leg segments.
- Preset movement: idle, walk, run, jump, talk.
- Simple local Indonesian prompt parser that converts recognized action words into sequential scenes.
- Per-scene duration, background, character and action controls.
- Playback and browser-side canvas recording.

## Export limitation
The current export is **WebM**, using `canvas.captureStream()` and `MediaRecorder`. It is not MP4. Browser support and recording performance depend on the device/browser. Audio, lip-sync, AI prompt understanding and MP4 conversion are not implemented yet.

## Cloudflare Pages
For a Cloudflare Pages project connected to this repository, use this branch for a preview deployment:
- Root directory: `2d-engine`
- Build command: leave empty
- Build output directory: `.`

This is a static HTML app and requires no build step. A new commit to this branch should trigger a preview deployment if branch preview builds are enabled in the Cloudflare Pages project.

## Next engineering steps
1. Test the current character movement in Chrome on Android.
2. Add scene editing and timeline scrubbing.
3. Add voice/audio track synchronization.
4. Add a tested MP4 export path where browser/device support allows it.
5. Connect an optional AI director; the baseline engine should remain usable without a paid API.
