import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

type Props = {
  children: React.ReactNode;
  durationInFrames: number;
  enterFrames?: number;
  exitFrames?: number;
  direction?: "up" | "down" | "none";
};

export const SceneTransition: React.FC<Props> = ({
  children,
  durationInFrames,
  enterFrames = 12,
  exitFrames = 12,
  direction = "up"
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, enterFrames, Math.max(enterFrames, durationInFrames - exitFrames), durationInFrames],
    [0, 1, 1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"}
  );
  const distance = direction === "none" ? 0 : direction === "up" ? 26 : -26;
  const translateY = interpolate(
    frame,
    [0, enterFrames, durationInFrames - exitFrames, durationInFrames],
    [distance, 0, 0, -distance],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"}
  );

  return (
    <AbsoluteFill style={{opacity, transform: "translate3d(0, " + translateY + "px, 0)"}}>
      {children}
    </AbsoluteFill>
  );
};
