# Generation pipeline

Idea → local brief analysis → project-specific creative direction → adaptive storyboard → scene-specific visual grammar and timing → procedural React/SVG artwork → frame-based Remotion animation → optional genuine human recording and RTL captions → H.264 MP4 → output integrity check.

The current local generator:
- segments sentences and groups dense scripts without dropping content;
- extracts subject keywords;
- selects a visual grammar per scene;
- derives a palette and direction from the brief;
- allocates whole-frame scene durations across the complete timeline;
- validates scene continuity before rendering.

Visual grammars currently include network, timeline, data, product, orbit and typography. They are low-level drawing systems, not finished video templates. Each scene receives its own narration, keywords, labels, purpose, duration and position.

The generator is deterministic and rule-based. It makes no remote inference calls and may need manual creative editing for ambiguous briefs. Full JSON brief import, SRT import, per-scene voice editing, advanced audio and 3D are future work.
