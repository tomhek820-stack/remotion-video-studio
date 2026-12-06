import React, {useMemo} from "react";
import {useVideoConfig} from "remotion";
import {seededRandom} from "./seeded";

type Props = {seed?: number; density?: number; opacity?: number};
export const PaperGrain: React.FC<Props> = ({seed = 17, density = 260, opacity = 0.12}) => {
  const {width,height} = useVideoConfig();
  const dots = useMemo(() => {
    const random = seededRandom(seed);
    return Array.from({length:Math.max(0,Math.min(1800,Math.floor(density)))},(_,i)=>({
      x:random()*width,y:random()*height,r:0.7+random()*1.5,a:0.25+random()*0.65,key:i
    }));
  },[seed,density,width,height]);
  return <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",opacity}}>
    {dots.map(dot=><circle key={dot.key} cx={dot.x} cy={dot.y} r={dot.r} fill="#75664D" opacity={dot.a}/>)}
  </svg>;
};
