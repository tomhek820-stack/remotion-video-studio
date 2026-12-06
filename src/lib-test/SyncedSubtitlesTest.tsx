import React from "react";
import {AbsoluteFill} from "remotion";
import {SyncedSubtitles} from "../lib/SyncedSubtitles";
import timings from "../data/timings.json";
export const SyncedSubtitlesTest: React.FC = () => <AbsoluteFill style={{background:"#07111E",justifyContent:"center",alignItems:"center",padding:70}}>
  <div dir="rtl" style={{position:"absolute",top:100,color:"#70D9E8",fontSize:28}}>اختبار مزامنة الكلمات العربية</div>
  <SyncedSubtitles timings={timings} fontSize={62}/>
</AbsoluteFill>;
