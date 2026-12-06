import React from "react";
type Props = {seed?: number; strength?: number; color?: string};
export const Vignette: React.FC<Props> = ({seed = 23, strength = 0.72, color = "#02050B"}) => {
  const variation = (((Math.imul(seed | 0, 1103515245) + 12345) >>> 16) % 9) / 100;
  const edge = Math.max(0,Math.min(0.95,strength + variation));
  return <div aria-hidden="true" style={{position:"absolute",inset:0,pointerEvents:"none",background:`radial-gradient(ellipse at 50% 46%, transparent 38%, ${color} ${Math.round((1-edge)*100)}%)`,opacity:0.92}}/>;
};
