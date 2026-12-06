# Getting started

Requires Node.js 20+, npm and Chromium supported by Remotion.

Run `npm install`, `npm run typecheck`, `npm test` and `npm run build`.

Generate a specification: `npm run generate -- --idea "وصف الفكرة هنا" --duration 30`.

Produce a video: `npm run produce -- --idea "وصف الفكرة هنا" --duration 30 --width 1080 --height 1920 --output out/final.mp4`.

For real human narration, record through `public/voice-recorder.html` in HTTPS/localhost, download and move the recording into `public/audio/`, then pass `--voice audio/name.webm`. The audio path is relative to `public/`.

The generated brief and render props are saved under `out/`. The renderer verifies the output file size and MP4 ftyp signature.
