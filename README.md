# Universal Generative Motion Studio

An API-key-free, project-specific video production engine built with React, TypeScript and Remotion.

## Production path

**Idea → creative direction → adaptive storyboard → generated scene specifications → procedural artwork → Remotion animation → human voice recording/subtitles → MP4.**

This is not a finished-template replacement tool. The local deterministic generator derives scene segmentation, visual grammar, palette, keywords and timeline from each individual brief. It does not claim autonomous LLM understanding and calls no paid API.

## Install and verify

```bash
npm install
npm run validate
npm run typecheck
npm test
npm run build
```

## Generate a new creative project

```bash
npm run generate -- --idea "اشرح كيف تتعلم الشبكات العصبية من البيانات ثم تتخذ قرارات ذكية." --duration 30 --width 1080 --height 1920
```

## Generate and render an MP4

```bash
npm run produce -- --idea "رحلة علمية تكشف كيف تتحول الطاقة الشمسية إلى كهرباء." --duration 24 --width 1080 --height 1920 --output out/solar-story.mp4
```

Import a real recording stored inside `public/` using `--voice audio/narration.webm`. Open `public/voice-recorder.html` over HTTPS or localhost to record through the microphone. Download the recording and place it under `public/audio/`; the recorder never uploads audio.

The generator currently uses local deterministic rules, not an AI model. The voice workflow records/imports genuine human audio; synthetic TTS is not mislabeled as human. Android/Termux rendering depends on Chromium/native binary compatibility; GitHub Actions is the reproducible rendering environment.
