# Roadmap

## Completed and verified: first idea-to-MP4 pipeline
- [x] Audit the repository and preserve the existing project.
- [x] Add the missing Remotion TSX entry point and dynamic MainComposition.
- [x] Generate a project-specific creative direction from an individual brief.
- [x] Generate an adaptive storyboard with subject keywords and scene purposes.
- [x] Preserve all narration sentences when the storyboard must group content.
- [x] Select content-derived network, timeline, data, product, orbit and typography visual grammars.
- [x] Assemble procedural scene artwork and frame-based animation in Remotion.
- [x] Add RTL captions and optional human audio import.
- [x] Add a browser microphone recorder with local preview and download.
- [x] Add generate and produce CLI commands.
- [x] Validate frame continuity and whole-frame timing.
- [x] Run TypeScript checks and Vitest tests.
- [x] Bundle Remotion and render a smoke MP4.
- [x] Render an independent six-second Arabic brief to H.264 MP4 in GitHub Actions.
- [x] Verify the generated MP4 with ffprobe and publish the workflow artifact.
- [x] Review rendered frames and remove duplicate narration/caption text.

## Next implementation priorities
1. Import/export the full structured JSON creative brief in `docs/CREATIVE_BRIEF.example.json`.
2. Wire SRT import and word-level/scene-level subtitle timing into production.
3. Add per-scene voice recording, trim, preview and synchronization.
4. Add multi-track audio, fades, mixing and loudness controls.
5. Split the inline renderer into independently testable scene modules.
6. Build the functional creative brief and storyboard editor.
7. Add a local media asset manager and missing-file checks.
8. Add richer procedural SVG/Canvas and Three.js scene families.
9. Implement creative history and anti-repetition similarity analysis.
10. Produce five independent genre demonstrations and visual regression tests.
11. Expand Arabic typography tests across exported frames and font fallbacks.

## Explicitly not implemented yet
No claim is made that 3D production, AI/LLM semantic planning, SRT CLI import, per-scene voice editing, audio mastering, asset management, anti-repetition history or a full graphical editor are complete.

Only mark a feature complete after implementation and execution evidence.
