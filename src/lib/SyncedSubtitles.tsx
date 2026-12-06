import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";

export type TimedWord = {word: string; startMs: number; endMs: number};
export type WordTimings = {words: TimedWord[]};
type Props = {timings: WordTimings; fontFamily?: string; fontSize?: number; activeColor?: string; inactiveColor?: string};

export const SyncedSubtitles: React.FC<Props> = ({
  timings, fontFamily = "Noto Sans Arabic, Noto Naskh Arabic, sans-serif",
  fontSize = 54, activeColor = "#FFD166", inactiveColor = "#F4F7FB"
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nowMs = (frame / fps) * 1000;
  return <div dir="rtl" lang="ar" style={{
    width: "88%", display: "flex", flexDirection: "row", flexWrap: "wrap",
    justifyContent: "center", alignItems: "center", gap: "0.22em 0.34em",
    textAlign: "center", fontFamily, fontSize, fontWeight: 800, lineHeight: 1.65,
    direction: "rtl", unicodeBidi: "plaintext", letterSpacing: "normal"
  }}>
    {timings.words.map((item, index) => {
      const active = nowMs >= item.startMs && nowMs < item.endMs;
      const spoken = nowMs >= item.endMs;
      return <span key={index} style={{
        color: active ? activeColor : inactiveColor,
        opacity: spoken ? 0.72 : active ? 1 : 0.48,
        textShadow: active ? `0 0 24px ${activeColor}88` : "none",
        transition: "none"
      }}>{item.word}</span>;
    })}
  </div>;
};
