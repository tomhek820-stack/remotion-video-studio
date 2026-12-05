# Reusable components

## Scenes

- `IntroScene`: animated title entrance and exit.
- `FeatureScene`: responsive three-card feature layout with staggered entrances.
- `OutroScene`: animated end card.

## Visual components

- `SceneTransition`: reusable fade-and-translate entrance/exit wrapper for scene boundaries.
- `StudioBackground`: animated grid, glow, and orbit ring.
- `AnimatedTitle`: spring-based title entrance with responsive sizing.
- `SubtitleTrack`: frame-based caption overlay with fade edges and RTL text support.
- `AudioTrack`: optional audio layer backed by Remotion's `Audio` and `staticFile`.

## Subtitle data

Use `parseSrt(source, fps)` from `src/lib/srt.ts` to parse SRT text into `SubtitleCue[]`. It accepts standard comma-millisecond timestamps, preserves UTF-8 text, strips simple inline tags, and returns cues sorted by start frame.
