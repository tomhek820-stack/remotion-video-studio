import test from "node:test";
import assert from "node:assert/strict";
import {parseSrt} from "../src/lib/srt.ts";

test("parses SRT timestamps and multiline Arabic captions", () => {
  const result = parseSrt("1\\n00:00:01,000 --> 00:00:02,500\\nمرحبا\\nبالعالم", 30);
  assert.deepEqual(result, [{startFrame: 30, endFrame: 75, text: "مرحبا بالعالم"}]);
});

test("sorts cues by start frame and ignores empty blocks", () => {
  const result = parseSrt("2\\n00:00:02,000 --> 00:00:03,000\\nSecond\\n\\n1\\n00:00:01,000 --> 00:00:02,000\\nFirst", 30);
  assert.deepEqual(result.map((cue) => cue.text), ["First", "Second"]);
});

test("rejects invalid frame rates and reversed timestamps", () => {
  assert.throws(() => parseSrt("x", 0), /fps/);
  assert.throws(() => parseSrt("1\\n00:00:02,000 --> 00:00:01,000\\nBad", 30), /after start/);
});
