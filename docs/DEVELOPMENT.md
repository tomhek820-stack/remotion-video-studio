# Development Guide

## Development loop

1. Install dependencies with \`npm ci\`.
2. Preview all compositions with \`npm run dev\`.
3. Run \`npm run typecheck\` and \`npm test\`.
4. Run \`npm run build\` to verify composition registration.
5. Run \`npm run render:smoke\` to verify a real MP4 render.

## Where to make changes

- Add or edit timeline scenes in \`src/scenes/\`.
- Put reusable visual layers in \`src/components/\`.
- Change the preset dimensions, FPS, or duration in \`src/config/compositions.ts\`.
- Update typed content defaults in \`src/types.ts\`.
- Add pure media or subtitle helpers in \`src/lib/\` and cover them with tests.

## Animation rules

Use \`useCurrentFrame()\`, \`useVideoConfig()\`, \`interpolate()\`, and \`spring()\`. Avoid wall-clock time, random values, network requests, and browser-only APIs in render components so every frame is deterministic.

## Pull request checklist

- TypeScript passes.
- Unit tests pass.
- Composition listing succeeds.
- Smoke MP4 renders successfully.
- Documentation is updated for new public props or commands.