# Arabic human voiceover

Genuine human narration requires a human recording. Open `public/voice-recorder.html` in a secure browser context, allow microphone access, record, preview and download. The page does not upload audio.

Move the file to `public/audio/` and pass `--voice audio/recording.webm` to `npm run produce`. The recording is placed at the start of the composition. Fine-grained scene splitting, trim controls and word-level sync are future work.

Arabic captions are rendered with RTL direction. The current initial caption timing follows the generated scene durations. No paid voice API or synthetic speech is used.
