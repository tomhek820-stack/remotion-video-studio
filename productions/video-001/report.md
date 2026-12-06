# Production Report — Video 001

## Intended export
- Title: تاريخ الورق: من الصين إلى العالم الإسلامي
- Format: 1080×1920, 30 fps, H.264 MP4.
- Target: approximately 60 seconds, with final duration determined by measured narration.

## Narration
- Source selection: use productions/video-001/narration.mp3 from the repository if present.
- Fallback: Piper Arabic Kareem, generated sentence by sentence.
- Label: SYNTHETIC unless a repository human recording is actually present.
- Scene boundaries: measured with ffprobe from each sentence audio segment.
- Word timing: ESTIMATED; distributed within measured sentence durations because no forced-alignment model is used.

## Audio
- Music: none.
- Voice loudness target: -16 LUFS integrated, true peak at or below -1.5 dBTP, measured/normalized with FFmpeg loudnorm.

## Visual QA
- 0.5-scale still for each scene: see qa/scene-*.png.
- 0.5-scale full preview: qa/preview.mp4.
- Contact sheet: qa/contact-sheet.png.
- Automated checks: non-empty MP4, ffprobe video/audio stream metadata, expected dimensions/FPS, audio stream present, render duration consistency, and QA command configured with silent=false.
- Human visual inspection: pending until the generated contact sheet and stills are reviewed after the workflow run.

## Verified / not verified
This report is updated by the workflow with actual render and ffprobe results. Do not treat intended settings as verified results.
- Verified:
- Not verified:
- Defects found:
- Fix loops:
- Font and voice model license notes:
- Synthetic elements:
