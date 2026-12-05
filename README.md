# Remotion Video Studio

A starter video production project built with Remotion, React and TypeScript.

## Features

- 1920x1080 Full HD composition
- 30 FPS
- 10-second demo video
- Animated title and background
- TypeScript source code
- Documented rendering workflow

## Requirements

- Node.js
- npm
- Remotion 4

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## List compositions

```bash
npm run build
```

## Render MP4

```bash
npm run render
```

Output:

`out/video.mp4`

## Project Structure

```text
remotion-video-studio/
├── src/
│   ├── index.ts
│   ├── Root.tsx
│   └── Video.tsx
├── docs/
├── out/
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

Edit `src/Root.tsx` to change:

- Video width
- Video height
- FPS
- Duration

## License

MIT
