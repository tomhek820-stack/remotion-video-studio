import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp"
  });

  const scale = interpolate(frame, [0, 45], [0.8, 1], {
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #09090f 0%, #172554 55%, #6d28d9 100%)",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center"
        }}
      >
        <div style={{ fontSize: 34, color: "#c4b5fd" }}>
          REMOTION VIDEO STUDIO
        </div>
        <div style={{ fontSize: 100, fontWeight: 900, marginTop: 25 }}>
          CREATE.
        </div>
        <div style={{ fontSize: 100, fontWeight: 900, color: "#a78bfa" }}>
          ANIMATE.
        </div>
        <div style={{ fontSize: 30, marginTop: 35, opacity: 0.8 }}>
          Frame {frame} · {fps} FPS
        </div>
      </div>
    </AbsoluteFill>
  );
};
