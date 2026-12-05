# Remotion Video Studio

A modular video production framework built with **Remotion 4, React 18, and TypeScript**. It includes reusable animated scenes, a configurable visual system, subtitle timing utilities, optional audio, landscape and vertical compositions, and an automated render smoke test.

## Requirements

- Node.js 22 or newer
- npm
- A supported desktop environment for local rendering (Chromium is managed by Remotion)

## Install

\`\`\`bash
npm ci
\`\`\`

## Preview and render

\`\`\`bash
npm run dev
npm run build
npm run render
npm run render:vertical
npm run render:smoke
\`\`\`

Rendered MP4 files are written to \`out/\`. The registered compositions are:

| Composition | Resolution | FPS | Duration |
| --- | ---: | ---: | ---: |
| \`MainComposition\` | 1920×1080 | 30 | 10 seconds |
| \`VerticalShort\` | 1080×1920 | 30 | 10 seconds |
| \`SmokeTest\` | 1280×720 | 30 | 2 seconds |

## Customize a video

Edit the typed defaults in \`src/types.ts\` or pass a JSON props file to Remotion:

\`\`\`bash
npx remotion render src/index.ts MainComposition out/custom.mp4 --props=props.json
\`\`\`

Supported props: \`title\`, \`eyebrow\`, \`accentColor\`, \`backgroundColor\`, \`subtitleCues\`, and \`audioFile\`. Subtitle cue times are composition-relative frame numbers. Put audio files under \`public/\` and set \`audioFile\` to a relative path such as \`audio/narration.mp3\`; use \`null\` for no audio.

To change dimensions, frame rate, or duration, edit \`src/config/compositions.ts\`.

## Quality checks

\`\`\`bash
npm run typecheck
npm test
npm run build
npm run render:smoke
\`\`\`

GitHub Actions runs these checks on pushes and pull requests. The smoke-test MP4 is uploaded as a workflow artifact.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Rendering and preview](docs/RENDERING.md)
- [Reusable components](docs/COMPONENTS.md)
- [Development guide](docs/DEVELOPMENT.md)

## Project layout

\`\`\`text
src/
  components/   Reusable visual and media layers
  config/       Composition presets
  lib/          Subtitle and media utilities
  scenes/       Timeline scene components
  Root.tsx      Composition registry
  Video.tsx     Main scene orchestration
  types.ts      Typed props and defaults
tests/          Utility tests
scripts/        Repository validation
docs/           Architecture and usage guides
\`\`\`

## Scope

The repository provides working scene, subtitle, audio, and rendering primitives. It does not claim to provide automatic script-to-video generation, voice synthesis, AI footage generation, or automatic subtitle transcription; those require separate providers and workflows.