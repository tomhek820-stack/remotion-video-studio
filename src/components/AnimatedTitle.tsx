import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

type Props = {title: string; eyebrow: string; accentColor: string};

export const AnimatedTitle: React.FC<Props> = ({title, eyebrow, accentColor}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const entrance = spring({frame, fps, config: {damping: 18, stiffness: 90, mass: 0.8}});
  const opacity = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: "clamp"});
  const translate = interpolate(entrance, [0, 1], [70, 0]);
  const fontSize = width < 1200 ? 66 : 104;

  return (
    <div style={{width: "86%", textAlign: "center", opacity, transform: `translateY(${translate}px)`}}>
      <div style={{fontSize: width < 1200 ? 22 : 30, color: accentColor, fontWeight: 700, letterSpacing: 2, marginBottom: 28}}>
        {eyebrow}
      </div>
      <div dir="rtl" style={{
        fontSize, lineHeight: 1.35, fontWeight: 900, color: "#F7FAFF",
        textShadow: `0 0 36px ${accentColor}55`,
        overflowWrap: "anywhere"
      }}>{title}</div>
      <div style={{height: 5, width: interpolate(frame, [12, 48], [0, width * 0.24], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}), background: accentColor, margin: "34px auto 0", borderRadius: 8, boxShadow: `0 0 24px ${accentColor}`}}/>
    </div>
  );
};
