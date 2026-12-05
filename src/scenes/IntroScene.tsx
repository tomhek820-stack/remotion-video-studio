import React from "react";
import {AbsoluteFill} from "remotion";
import {AnimatedTitle} from "../components/AnimatedTitle";
import {SceneTransition} from "../components/SceneTransition";

type Props = {title: string; eyebrow: string; accentColor: string};

export const IntroScene: React.FC<Props> = (props) => (
  <SceneTransition durationInFrames={90} direction="up">
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}>
      <AnimatedTitle {...props}/>
    </AbsoluteFill>
  </SceneTransition>
);
