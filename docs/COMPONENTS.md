# Components and visual grammars

## Production composition
- `src/index.tsx`: Remotion root, dynamic MainComposition and CI SmokeTest.
- `Video`: sequences project-specific scenes, optional voice recording and timed captions.
- `GeneratedScene`: procedurally assembles artwork from scene data and the selected visual grammar.

## Current visual grammars
- **network** — connected nodes and relationship lines.
- **timeline** — sequential milestones and animated progress.
- **data** — generated bar visualizations from scene keywords.
- **product** — perspective product-stage composition.
- **orbit** — animated orbital paths and bodies.
- **typography** — large editorial title composition.

Scene content, labels, timing and mode selection come from the current project brief. These primitives are not pre-rendered finished video templates.

## Existing reusable components
The original `IntroScene`, `FeatureScene`, `OutroScene`, `SceneTransition`, `StudioBackground`, `AnimatedTitle`, `SubtitleTrack` and `AudioTrack` remain in the repository as reusable components. The initial generated composition currently uses its own compact renderer in `src/index.tsx`; migration to separately testable scene modules is a future refactor.

## Subtitle data
`parseSrt(source, fps)` from `src/lib/srt.ts` parses SRT timestamps and Arabic text. It is unit-tested, but SRT file import is not yet wired into the production CLI.
