import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import type {SubtitleCue} from "../types";

type Props = {cues: SubtitleCue[]; accentColor: string};

export const SubtitleTrack: React.FC<Props> = ({cues, accentColor}) => {
  const frame = useCurrentFrame();
  const {height, width} = useVideoConfig();
  const cue = cues.find((item) => frame >= item.startFrame && frame < item.endFrame);
  if (!cue) return null;
  const fadeIn = interpolate(frame - cue.startFrame, [0, 6], [0, 1], {extrapolateRight: "clamp"});
  const fadeOut = interpolate(cue.endFrame - frame, [0, 6], [0, 1], {extrapolateLeft: "clamp"});
  return (
    <div dir="rtl" style={{
      position: "absolute", bottom: height * 0.09, left: "8%", width: "84%",
      textAlign: "center", opacity: Math.min(fadeIn, fadeOut),
      fontSize: width < 1200 ? 26 : 36, fontWeight: 700, color: "#FFFFFF",
      padding: "18px 28px", borderRadius: 18,
      background: "rgba(3, 8, 18, 0.76)", border: `1px solid ${accentColor}66`,
      boxShadow: `0 10px 36px ${accentColor}18`
    }}>{cue.text}</div>
  );
};
