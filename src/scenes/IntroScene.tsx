import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {AnimatedTitle} from "../components/AnimatedTitle";

type Props = {title: string; eyebrow: string; accentColor: string};

export const IntroScene: React.FC<Props> = (props) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, 78, 90], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{justifyContent: "center", alignItems: "center", opacity}}>
    <AnimatedTitle {...props}/>
  </AbsoluteFill>;
};
