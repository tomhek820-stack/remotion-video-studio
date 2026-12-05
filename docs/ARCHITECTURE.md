# Architecture

The project separates composition registration, scene choreography, reusable visual components, media utilities, and user-facing configuration.

- `src/Root.tsx`: registers landscape, vertical, and CI smoke-test compositions.
- `src/Video.tsx`: orchestrates the default scene timeline and shared layers.
- `src/scenes/`: self-contained scene components. Each scene uses Remotion's local frame inside its parent `Sequence`.
- `src/components/`: reusable background, title, subtitle, audio, and scene-transition layers.
- `src/lib/srt.ts`: converts SRT timestamps to frame-based subtitle cues.
- `src/types.ts`: typed video props and editable defaults.

## Timeline

The sample composition is 300 frames at 30 FPS. Intro, feature, and outro sequences overlap slightly to allow opacity-based transitions. Subtitle cues use composition-relative frames and are rendered as a separate overlay.

## Extension rules

1. Keep scene components deterministic: derive animation from `useCurrentFrame()`.
2. Pass content and colors through typed props rather than hard-coding them into shared components.
3. Keep media in `public/` and reference it with `staticFile()`.
4. Use `Sequence` to place scenes and media on the global timeline.
5. Add a focused test whenever a pure utility is introduced.
