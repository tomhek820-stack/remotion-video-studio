import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

type Props = {accentColor: string};

export const OutroScene: React.FC<Props> = ({accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({frame, fps, config: {damping: 16, stiffness: 100}});
  const opacity = interpolate(frame, [0, 15, 85, 105], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{justifyContent: "center", alignItems: "center", opacity, textAlign: "center"}}>
    <div style={{transform: `scale(${scale})`}}>
      <div style={{fontSize: 30, color: accentColor, fontWeight: 800, marginBottom: 24}}>ابدأ الآن</div>
      <div dir="rtl" style={{fontSize: 78, color: "white", fontWeight: 900}}>الفكرة تستحق أن تُرى</div>
      <div style={{fontSize: 26, color: "#AAB8CB", marginTop: 28}}>REMOTION VIDEO STUDIO</div>
    </div>
  </AbsoluteFill>;
};
