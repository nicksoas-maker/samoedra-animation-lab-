# SAMOEDRA Animation Lab 2.0 — Hybrid

A clean, isolated rebuild of the animation workspace. The original application remains untouched on the main branch.

## Phase 1 foundation
- Local Canvas 2D animation preview.
- Scene list, title, description, motion selection, and duration controls.
- Play, pause, stop, and timeline scrubbing.
- Project JSON export/import.
- WebM recording through MediaRecorder when supported by the browser.
- No API key, billing account, or network request is required for the core editor.

## Open
Open `index.html` through GitHub Pages at `/v2/` after this branch is merged/deployed, or serve the repository root with any static web server.

## Current limits
This is a foundation build, not the complete AI animation product. The character is a procedural Canvas placeholder. AI Director, image generation, character assets, audio tracks, MP4 encoding, and advanced timeline editing are later phases. WebM recording support depends on browser MediaRecorder support.

## Manual smoke test
1. Load the page; confirm the character and forest render.
2. Play and pause; confirm the timeline and time readout move.
3. Scrub to the middle and confirm the frame changes.
4. Add a scene, edit its title/text/motion/duration, and switch between scenes.
5. Export JSON, reload it, and confirm scene data is restored.
6. Record WebM on a browser supporting Canvas captureStream and MediaRecorder.
