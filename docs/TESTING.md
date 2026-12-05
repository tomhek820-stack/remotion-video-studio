# Testing

Run locally:

```bash
npm install
npm run validate
npm run typecheck
npm test
npm run build
```

GitHub Actions additionally:
1. Installs a supported Chrome build.
2. Validates repository structure.
3. Runs TypeScript and Vitest.
4. Bundles the Remotion entry point.
5. Renders a 30-frame smoke MP4.
6. Generates a separate six-second project-specific video from an Arabic brief.
7. Verifies both MP4 outputs with ffprobe.
8. Publishes both files as the `remotion-production-validation` artifact.

The production CLI also checks file size and the MP4 `ftyp` signature. The current CI sample proves the pipeline executes; it is not a substitute for reviewing artistic quality across every genre or aspect ratio.
