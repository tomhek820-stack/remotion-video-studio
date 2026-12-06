import React from "react";
import {AbsoluteFill} from "remotion";
import {PaperGrain} from "../lib/PaperGrain";
import {Vignette} from "../lib/Vignette";
export const OverlaysTest: React.FC = () => <AbsoluteFill style={{background:"#D8C9A9",justifyContent:"center",alignItems:"center"}}>
  <PaperGrain seed={314159} density={1100} opacity={0.48}/>
  <Vignette seed={2718} strength={0.66} color="#17202B"/>
  <div dir="rtl" style={{position:"relative",fontSize:68,fontWeight:900,color:"#182536"}}>اختبار الملمس والإضاءة</div>
</AbsoluteFill>;
