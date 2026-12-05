# Implemented architecture

1. **Brief input** — the CLI accepts an individual idea, title, duration, dimensions, FPS and optional human recording path.
2. **Creative analysis** — `scripts/creative.ts` segments narration, groups dense sentence lists without discarding text, extracts subject keywords and infers a visual grammar.
3. **Creative direction** — palette, mood, typography, camera framing and animation intent are derived locally from the brief.
4. **Storyboard** — each scene receives a purpose, narration, keywords, visual mode, nodes, frame start and duration.
5. **Validation** — scene continuity, whole-frame durations, narration and subtitle intervals are checked before rendering.
6. **Procedural composition** — `src/index.tsx` assembles content-driven network, timeline, data, product, orbit or typography artwork.
7. **Remotion rendering** — scene sequences, optional human audio and RTL captions are rendered to H.264 MP4.
8. **Output verification** — the production CLI checks file size and the MP4 `ftyp` signature; CI additionally verifies format and duration using ffprobe.

The generator is deterministic and rule-based. It does not call a cloud model, paid API or external inference service. The six visual grammars are reusable low-level primitives, not finished compositions.
