import type {SubtitleCue} from "../types";

const timestampToMs = (value: string): number => {
  const match = value.trim().match(/^(\\d{2}):(\\d{2}):(\\d{2}),(\\d{3})$/);
  if (!match) throw new Error(`Invalid SRT timestamp: ${value}`);
  const [, hours, minutes, seconds, milliseconds] = match;
  return (((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000) + Number(milliseconds);
};

export const parseSrt = (input: string, fps: number): SubtitleCue[] => {
  if (!Number.isFinite(fps) || fps <= 0) throw new Error("fps must be a positive number");
  const blocks = input.replace(/^\\uFEFF/, "").trim().split(/\\r?\\n\\s*\\r?\\n/);
  const cues: SubtitleCue[] = [];

  for (const block of blocks) {
    const lines = block.split(/\\r?\\n/).map((line) => line.trim()).filter(Boolean);
    const timingIndex = lines.findIndex((line) => line.includes("-->"));
    if (timingIndex < 0) continue;
    const [start, end] = lines[timingIndex].split("-->").map((part) => part.trim().split(/\\s+/)[0]);
    const startMs = timestampToMs(start);
    const endMs = timestampToMs(end);
    if (endMs <= startMs) throw new Error("Subtitle end must be after start");
    const text = lines.slice(timingIndex + 1).join(" ").replace(/<[^>]*>/g, "").trim();
    if (!text) continue;
    cues.push({
      startFrame: Math.floor((startMs / 1000) * fps),
      endFrame: Math.max(Math.floor((startMs / 1000) * fps) + 1, Math.ceil((endMs / 1000) * fps)),
      text
    });
  }

  return cues.sort((a, b) => a.startFrame - b.startFrame);
};
