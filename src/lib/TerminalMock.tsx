import React from "react";
import {useCurrentFrame} from "remotion";

type Props = {commands: string[]; charsPerFrame?: number; prompt?: string; title?: string};
export const TerminalMock: React.FC<Props> = ({commands, charsPerFrame = 1.8, prompt = "$", title = "TERMUX"}) => {
  const frame = useCurrentFrame();
  const safeRate = Math.max(0.1, charsPerFrame);
  const totalChars = Math.max(0, Math.floor(frame * safeRate));
  let remaining = totalChars;
  const visible = commands.map((command) => {
    const shown = command.slice(0, Math.min(command.length, remaining));
    remaining = Math.max(0, remaining - command.length);
    return {command, shown, complete: shown.length === command.length};
  });
  return <div dir="rtl" style={{width: "86%", border: "1px solid #1D5264", borderRadius: 22, overflow: "hidden", background: "#06111B", boxShadow: "0 24px 70px #0008", fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"}}>
    <div dir="ltr" style={{display:"flex",alignItems:"center",gap:9,padding:"17px 22px",background:"#102431",color:"#9EC9D5",fontSize:20}}>
      <span style={{color:"#FF6B6B"}}>●</span><span style={{color:"#FFD166"}}>●</span><span style={{color:"#62D6A5"}}>●</span><span style={{marginLeft:12}}>{title}</span>
    </div>
    <div dir="ltr" style={{padding:"28px 30px",minHeight:260,textAlign:"left",fontSize:28,lineHeight:1.9,color:"#E6F4F7",whiteSpace:"pre-wrap",overflowWrap:"anywhere",unicodeBidi:"plaintext"}}>
      {visible.map((line,index)=><div key={index}><span style={{color:"#FFD166"}}>{prompt} </span><span>{line.shown}</span>{!line.complete && line.shown.length>0 ? <span style={{color:"#00E5FF"}}>▍</span>:null}</div>)}
    </div>
  </div>;
};
