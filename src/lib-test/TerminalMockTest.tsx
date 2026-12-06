import React from "react";
import {AbsoluteFill} from "remotion";
import {TerminalMock} from "../lib/TerminalMock";
export const TerminalMockTest: React.FC = () => <AbsoluteFill style={{background:"#07111E",justifyContent:"center",alignItems:"center",gap:36}}>
  <div dir="rtl" style={{color:"#70D9E8",fontSize:30}}>اختبار الطرفية وظهور الأوامر تدريجياً</div>
  <TerminalMock title="TERMUX · MOCK" commands={["git init","gh repo create my-project --private","git push -u origin main"]} charsPerFrame={2}/>
</AbsoluteFill>;
