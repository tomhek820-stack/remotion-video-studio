# Asset and license register

| Asset | Use | Source / license | Status |
|---|---|---|---|
| Noto Naskh Arabic | Arabic titles and word captions | Google Fonts / SIL Open Font License 1.1; bundled from `@fontsource/noto-naskh-arabic`. License text is in the installed package. | Bundled dependency; no external font fetch at render time. |
| Piper TTS runtime | Synthetic Arabic narration when no human recording exists | Piper TTS project, GPL-3.0-or-later distribution. | Installed in CI; speech is labelled SYNTHETIC. |
| Kareem Arabic voice | Arabic speech synthesis | `rhasspy/piper-voices`, `ar/ar_JO/kareem/medium`; model files and model card are downloaded from the upstream repository. | Model repository metadata identifies MIT; the training dataset license is not independently confirmed here. |
| Visuals | Terminal, phone, cloud runner, flow nodes, panels, blueprint grid and scan texture | Original SVG/CSS/React code in this repository. | No stock footage, no external screenshots, no third-party visual assets. |
| Pad and UI ticks | Quiet background bed and node-activation sounds | Generated procedurally in Python from sine waves; no sampled audio. | Original generated audio. |
| Three.js / WebGL | Not used | Not applicable | 2D only. |

The video is not published. Its MP4 and QA outputs are retained only as GitHub Actions artifacts.
