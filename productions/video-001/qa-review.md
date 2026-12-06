# Visual and Technical QA Review — Video 001

## Reviewed preview
- Workflow run: 47696497485
- Preview artifact: video-001-preview-qa (artifact ID 16006773225)
- Contact sheet: qa/contact-sheet.png
- Scene stills: eight PNGs, one for each scene, rendered at scale 0.5.
- Full preview: qa/preview.mp4
- Preview QA result: PASS; command explicitly used silent=false.
- Preview dimensions: 540×960 (0.5 scale of 1080×1920).
- Frame rate: 30 fps.
- Duration: 58.645 seconds.
- Video/audio: H.264 + AAC, 48 kHz stereo audio.
- Audio stream: present.
- Narration: SYNTHETIC — Piper Arabic Kareem; no human recording was present at productions/video-001/narration.mp3 when the workflow ran.
- Subtitle timing: sentence durations measured from individual audio segments with ffprobe; word boundaries ESTIMATED by word length and labelled ESTIMATED.
- Measured integrated loudness: -16.5 LUFS, measured from the preview audio with FFmpeg ebur128.

## Visual review
Reviewed the full contact sheet and individual scene stills, plus selected frames from the preview. No cropped titles, subtitle overlap, clipped terminal commands or broken RTL shaping remain.

### Corrections made after visual inspection
1. Removed a fabricated-looking CPU percentage from the phone mockup and explicitly labelled the panel as an illustration.
2. Increased terminal command typography from 17 px to 20 px while keeping the five commands LTR and readable.
3. Replaced per-frame SVG fractal noise with lightweight static scanlines and subtle grain dots to keep CPU rendering practical.
4. Changed the runner's artifact state to ARTIFACT / UPLOADING until the upload checkpoint completes; ARTIFACT READY appears only after completion.

## Fix-loop accounting
- Visual correction passes: 2.
- Maximum allowed: 4.
- Final contact sheet after corrections: PASS.
- Remaining visual defects: none observed.

## Technical compliance
- Eight 2D scenes only; SVG/CSS, no Three.js or WebGL rendering.
- Original code-drawn terminal and runner mockups; no screenshots or stock footage.
- Five terminal commands only: git init, gh repo create, gh workflow run, gh run watch, gh run download.
- Procedural pad and UI activation ticks mixed under narration; preview measured at -16.5 LUFS.
- No publication or release performed.

## Final render gate
This review record triggers the separate final workflow. The final 1080×1920 MP4 and final QA/report are not marked complete until that workflow succeeds.
