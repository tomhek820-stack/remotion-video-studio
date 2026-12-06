# Previewing and rendering

## Install
Use Node.js 20+, npm and a Chromium build supported by Remotion.

```bash
npm install
npm run validate
npm run typecheck
npm test
npm run build
```

## Preview
```bash
npm run dev
```
Open `MainComposition` in Remotion Studio.

## Generate a project specification
```bash
npm run generate -- --idea "وصف الفكرة هنا" --duration 30 --width 1080 --height 1920 --output out/project.json
```

## Render an MP4
```bash
npm run produce -- --idea "وصف الفكرة هنا" --duration 30 --width 1080 --height 1920 --output out/final.mp4
```

Import human narration with `--voice audio/recording.webm`; media paths are relative to `public/`. If the renderer runs in CI, set `CHROME_PATH` to the Chromium executable path.

The production command verifies output existence, size and MP4 signature. CI renders an additional project-specific six-second sample and verifies MP4 format and duration with ffprobe.

Android/Termux rendering may be limited by Chromium and native binary compatibility. GitHub Actions or supported Linux is the reproducible render path.
