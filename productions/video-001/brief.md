# Production Brief — Render from a phone

## Topic
Build and render a complete project from an Android phone using Termux and GitHub Actions, without a computer.

## Delivery
- Arabic MSA, simple and direct.
- Vertical 9:16, 1080×1920, 30 fps.
- Target duration: 45–60 seconds; actual duration follows measured narration.
- Original Remotion composition; 2D only (SVG, CSS and procedural audio). No Three.js, WebGL, stock footage or third-party screenshots.
- Intended audience: Arabic speakers who have only a phone.

## Core message
The phone controls the project and sends source files. A GitHub-hosted runner performs the heavy build and render. The finished MP4 is stored as a workflow artifact and downloaded back to the phone.

## Creative direction
Dark technical blueprint (#050B16), restrained cyan (#25D9E8) and amber (#FFB84D), thin connector lines, subtle grid, scan noise, compact interface panels and original code-drawn mock UIs. Arabic composition is RTL. Terminal commands are LTR, monospaced and visibly presented as illustrative mock UI—not screenshots or a claim that a real run is in progress.

## Story logic
Question → phone limitation → split responsibilities → animated five-node pipeline → real CLI command sequence → cloud runner and artifact → honest limits → one takeaway and ABU MOHAMMED TECH end card.

## Technical honesty
- Standard GitHub-hosted Ubuntu runners are CPU VMs and do not include a dedicated GPU. GitHub documents GPU-powered larger runners for eligible Team/Enterprise plans.
- Private-repository Actions usage draws from plan allowances and may incur charges after included minutes.
- GitHub Actions is not unlimited free rendering.
- Start with a low-scale preview; render full resolution only after the preview passes.
- The five commands shown are valid GitHub CLI/Git commands. `gh workflow run` requires a workflow with `workflow_dispatch`.

## Narration and captions
Use productions/video-001/narration.mp3 only if a human recording exists before the run. No such recording is currently in this branch, so CI generates Arabic speech with Piper and labels it SYNTHETIC. Sentence durations are measured from generated audio; individual word boundaries are estimated from word lengths and labelled ESTIMATED.

## Sound
Original quiet procedural tonal bed and short UI ticks on node activation. Voice is the foreground. Duck the bed under narration and normalize the final mix to -16 LUFS integrated, true peak no higher than -1.5 dBTP.

## Acceptance
One half-scale still per scene, half-scale full preview, contact sheet, preview QA requiring an audio stream (silent=false), visual review and at most four correction loops, then 1080×1920 final MP4 and final QA. Upload MP4, QA files, contact sheet, production documents and factual report as GitHub Actions artifacts. Do not publish the video.
