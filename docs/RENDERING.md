# Previewing and rendering

## Install

Use Node.js 22 or newer and npm:

```bash
npm ci
```

## Preview

```bash
npm run dev
```

Open the composition picker in Remotion Studio. Available compositions are `MainComposition`, `VerticalShort`, and `SmokeTest`.

## Render

```bash
npm run render
npm run render:vertical
npm run render:smoke
```

Files are written under `out/`. The smoke render is intentionally short and is used by CI to verify that Chromium can render an actual MP4.

## Custom props

Create a JSON file, for example `props.json`, with any subset of `title`, `eyebrow`, `accentColor`, `backgroundColor`, `subtitleCues`, and `audioFile`, then pass it to the Remotion CLI:

```bash
npx remotion render src/index.ts MainComposition out/custom.mp4 --props=props.json
```

Place audio and other media in `public/`. Set `audioFile` to a path relative to `public/`, such as `audio/narration.mp3`. Set it to `null` to omit audio.
