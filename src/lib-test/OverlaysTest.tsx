import React from "react";
import {AbsoluteFill} from "remotion";
import {PaperGrain} from "../lib/PaperGrain";
import {Vignette} from "../lib/Vignette";
export const OverlaysTest: React.FC = () => <AbsoluteFill style={{background:"#D8C9A9",justifyContent:"center",alignItems:"center"}}>
  <div dir="rtl" style={{fontSize:68,fontWeight:900,color:"#182536"}}>اختبار الملمس والإضاءة</div>
  <div style={{position:"absolute",inset:0}}><PaperGrain seed={314159} density={600} opacity={0.34}/><Vignette seed={2718} strength={0.62} color="#17202B"/></div>
</AbsoluteFill>;
