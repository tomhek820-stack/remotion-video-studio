import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

type Props = {accentColor: string; backgroundColor: string};

export const StudioBackground: React.FC<Props> = ({accentColor, backgroundColor}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const drift = interpolate(frame, [0, 300], [0, 90], {extrapolateRight: "extend"});
  const glow = interpolate(Math.sin(frame / 22), [-1, 1], [0.12, 0.3]);

  return (
    <AbsoluteFill style={{background: backgroundColor, overflow: "hidden"}}>
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse at 50% 42%, ${accentColor}22 0%, transparent 58%)`,
        opacity: glow
      }}/>
      <div style={{
        position: "absolute", inset: -200,
        backgroundImage: `linear-gradient(${accentColor}16 1px, transparent 1px), linear-gradient(90deg, ${accentColor}16 1px, transparent 1px)`,
        backgroundSize: "72px 72px",
        transform: `perspective(900px) rotateX(58deg) translateY(${drift}px) scale(1.35)`,
        transformOrigin: "center center",
        maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)"
      }}/>
      <div style={{
        position: "absolute", width: Math.min(width, height) * 0.72,
        height: Math.min(width, height) * 0.72, borderRadius: "50%",
        border: `1px solid ${accentColor}22`, left: "50%", top: "50%",
        transform: `translate(-50%, -50%) rotate(${frame * 0.08}deg)`
      }}/>
    </AbsoluteFill>
  );
};
