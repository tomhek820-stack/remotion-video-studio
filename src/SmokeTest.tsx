import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

export const SmokeTest: React.FC = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor: "#07111F", justifyContent: "center", alignItems: "center", color: "white", fontFamily: "Arial"}}>
    <div style={{fontSize: 64, fontWeight: 800}}>RENDER OK</div>
    <div style={{fontSize: 28, marginTop: 18}}>Frame {frame}</div>
  </AbsoluteFill>;
};
