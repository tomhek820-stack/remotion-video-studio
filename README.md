# Universal Generative Motion Studio

An API-key-free, project-specific video production engine built with React, TypeScript and Remotion.

## Verified production path

**Idea → local creative direction → adaptive storyboard → scene specifications → procedural artwork → Remotion animation → optional human voice recording and captions → H.264 MP4.**

This is not a finished-template replacement tool. The local deterministic generator derives scene segmentation, visual grammar, palette, keywords and timing from each individual brief. It does not claim autonomous LLM understanding and calls no paid API.

## Install and verify

Requires Node.js 20+, npm and Chromium supported by Remotion.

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

## Verified CI production

GitHub Actions runs typechecking, unit tests, a Remotion bundle, a smoke render, a separate six-second project-specific MP4 render and ffprobe verification. The generated validation video is published as the `remotion-production-validation` workflow artifact.

## Current scope

The generator uses local deterministic rules, not an AI model. Human audio is recorded/imported by the user; synthetic TTS is not mislabeled as human. The current composition provides six 2D visual grammars. Per-scene voice editing, SRT import, audio mixing, 3D, anti-repetition memory and a graphical storyboard editor remain future work.

Android/Termux rendering depends on Chromium/native binary compatibility; GitHub Actions is the reproducible rendering environment.
