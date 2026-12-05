import {readFileSync, existsSync} from "node:fs";
import {strict as assert} from "node:assert";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const required = [
  "src/Root.tsx", "src/Video.tsx", "src/types.ts",
  "src/components/StudioBackground.tsx", "src/components/AnimatedTitle.tsx",
  "src/components/SubtitleTrack.tsx", "src/components/AudioTrack.tsx", "src/components/SceneTransition.tsx",
  "src/scenes/IntroScene.tsx", "src/scenes/FeatureScene.tsx",
  "src/scenes/OutroScene.tsx", "src/lib/srt.ts", "docs/DEVELOPMENT.md"
];
for (const path of required) assert.ok(existsSync(path), `Missing required project file: ${path}`);
for (const script of ["dev", "build", "render", "render:vertical", "render:smoke", "typecheck", "test"]) {
  assert.ok(pkg.scripts[script], `Missing npm script: ${script}`);
}
console.log(`Project structure validated: ${required.length} required files and 7 scripts.`);
