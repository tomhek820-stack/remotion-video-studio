import React from "react";
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {SceneTransition} from "../components/SceneTransition";

type Props = {accentColor: string};

export const OutroScene: React.FC<Props> = ({accentColor}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({frame, fps, config: {damping: 16, stiffness: 100}});
  return (
    <SceneTransition durationInFrames={105} direction="up">
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", textAlign: "center"}}>
        <div style={{transform: "scale(" + scale + ")"}}>
          <div style={{fontSize: 30, color: accentColor, fontWeight: 800, marginBottom: 24}}>ابدأ الآن</div>
          <div dir="rtl" style={{fontSize: 78, color: "white", fontWeight: 900}}>الفكرة تستحق أن تُرى</div>
          <div style={{fontSize: 26, color: "#AAB8CB", marginTop: 28}}>REMOTION VIDEO STUDIO</div>
        </div>
      </AbsoluteFill>
    </SceneTransition>
  );
};
