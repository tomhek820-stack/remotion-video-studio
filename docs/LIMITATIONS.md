# Current limitations

- Creative planning is local and rule-based, not an LLM. Complex or ambiguous briefs may need human revision.
- The CLI accepts an idea and render options; importing/exporting the complete structured JSON brief is not yet wired.
- The current visual engine has six 2D procedural grammars. Three.js/React Three Fiber and advanced 3D lighting are not implemented.
- Human voice recording is supported through a browser MediaRecorder page, and existing recordings can be imported. Microphone access requires HTTPS or localhost and user permission.
- The recorder has preview/download, but the application does not yet provide scene-level recording, trim, retakes or waveform editing.
- Imported narration is placed at the beginning of the composition; scene-level synchronization and automated alignment are pending.
- Generated captions follow scene narration timing. SRT import and word-level synchronization are not yet wired into the production command.
- Multi-track music/SFX, EQ, compression, loudness normalization and advanced fades are pending.
- No persistent creative history or anti-repetition similarity analysis exists yet.
- The product currently has a CLI workflow and a recorder page, not the full dashboard/storyboard/timeline interface.
- CI verifies a short generated MP4. Longer, portrait and 4K productions and broad Arabic typography/font coverage still need additional visual tests.
- Android/Termux rendering depends on Chromium and native binary compatibility; GitHub Actions is the supported reproducible environment.
