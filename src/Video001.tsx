import React from "react";
import {
  AbsoluteFill, Audio, Sequence, staticFile, interpolate,
  useCurrentFrame, useVideoConfig
} from "remotion";

type WordTiming = { text: string; startFrame: number; endFrame: number };
type Scene = {
  id: string; title: string; caption: string; visual: string;
  startFrame: number; durationInFrames: number;
  wordTimings: WordTiming[]; timingLabel: string;
};
export type TechCloudProps = {
  title: string; width: number; height: number; fps: number;
  durationInFrames: number; audio: string; narrationType: string;
  subtitleTiming: string; scenes: Scene[];
};

export const defaultTechCloudProps: TechCloudProps = {
  title: "ابنِ وارندر مشروعاً كاملاً من جوالك",
  width: 1080, height: 1920, fps: 30, durationInFrames: 1500,
  audio: "productions/video-001/narration.mp3",
  narrationType: "SYNTHETIC", subtitleTiming: "ESTIMATED", scenes: []
};

const C = {
  bg: "#050B16", panel: "#0B1728", panel2: "#102238",
  cyan: "#25D9E8", amber: "#FFB84D", white: "#EDF7FF",
  muted: "#8FA8BD", line: "#24435A", green: "#69E3B1"
};

const Blueprint: React.FC = () => (
  <AbsoluteFill style={{
    backgroundColor: C.bg, overflow: "hidden",
    backgroundImage:
      "linear-gradient(rgba(37,217,232,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(37,217,232,.055) 1px,transparent 1px),radial-gradient(ellipse at 50% 42%,rgba(37,217,232,.11),transparent 58%)",
    backgroundSize: "54px 54px,54px 54px,100% 100%"
  }}>
    <svg viewBox="0 0 1080 1920" preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: .12 }}>
      <defs>
        <pattern id="scan-lines" width="4" height="6" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#A8D6E0" opacity=".28"/>
        </pattern>
        <pattern id="grain-dots" width="17" height="19" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="5" r="0.7" fill="#B6D5E2" opacity=".2"/>
          <circle cx="13" cy="14" r="0.55" fill="#B6D5E2" opacity=".16"/>
        </pattern>
      </defs>
      <rect width="1080" height="1920" fill="url(#scan-lines)" opacity=".18"/>
      <rect width="1080" height="1920" fill="url(#grain-dots)" opacity=".24"/>
    </svg>
    <div style={{ position: "absolute", inset: 28, border: "1px solid #25D9E822" }}/>
  </AbsoluteFill>
);

const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({children, color = C.muted}) =>
  <div style={{ color, fontSize: 20, fontWeight: 800 }}>{children}</div>;

const Panel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({children, style}) =>
  <div style={{
    border: "1px solid " + C.line, borderRadius: 20,
    background: "linear-gradient(145deg,rgba(16,34,56,.96),rgba(7,16,29,.96))",
    boxShadow: "0 22px 70px rgba(0,0,0,.25)", ...style
  }}>{children}</div>;

const PhoneGlyph: React.FC<{x?: number; y?: number; scale?: number; active?: boolean}> =
  ({x = 0, y = 0, scale = 1, active = false}) => (
  <g transform={"translate(" + x + " " + y + ") scale(" + scale + ")"}>
    <rect x="0" y="0" width="210" height="390" rx="28" fill="#0A1422"
      stroke={active ? C.cyan : "#55718A"} strokeWidth="6"/>
    <rect x="13" y="28" width="184" height="325" rx="14" fill="#101F31"/>
    <rect x="78" y="12" width="54" height="5" rx="3" fill="#7893A9"/>
    <circle cx="105" cy="371" r="8" fill="#7893A9"/>
    <path d="M28 84H178M28 112H158M28 140H170" stroke={C.cyan} strokeWidth="5" opacity=".72"/>
    <rect x="28" y="178" width="150" height="78" rx="9" fill="#07111D" stroke={C.line} strokeWidth="3"/>
    <path d="M42 202H155M42 224H128M42 244H145" stroke={C.amber} strokeWidth="4" opacity=".8"/>
  </g>
);

const CloudGlyph: React.FC<{x?: number; y?: number; active?: boolean}> = ({x=0,y=0,active=false}) => (
  <g transform={"translate(" + x + " " + y + ")"}>
    <path d="M70 150C28 150 12 122 12 91C12 58 38 35 72 38C85 4 116 -8 150 8C169 17 181 34 184 54C222 49 252 75 252 110C252 137 230 156 202 156Z"
      fill="#10263B" stroke={active ? C.cyan : "#55718A"} strokeWidth="6"/>
    <rect x="78" y="77" width="112" height="60" rx="9" fill="#07111D" stroke={C.amber} strokeWidth="4"/>
    <path d="M92 94H176M92 110H156M92 125H168" stroke={C.cyan} strokeWidth="4"/>
  </g>
);

const HookVisual: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 24], [60, 0], {extrapolateRight: "clamp"});
  const pulse = 1 + Math.sin(f / 8) * .025;
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center"}}>
    <div style={{position:"absolute",top:"17%",left:"9%",right:"9%"}}>
      <Label color={C.cyan}>ABU MOHAMMED TECH / FIELD NOTE 001</Label>
    </div>
    <div dir="rtl" style={{
      width:"84%",textAlign:"center",fontSize:76,lineHeight:1.45,
      color:C.white,fontWeight:900,transform:"translateY("+rise+"px) scale("+pulse+")",
      textShadow:"0 0 48px rgba(37,217,232,.18)"
    }}>كيف تُرندر فيديو بدون حاسوب؟</div>
    <svg viewBox="0 0 900 470" style={{width:"84%",height:470,marginTop:55}}>
      <PhoneGlyph x={345} y={28} scale={.95} active/>
      <path d="M450 0V-45M450 440V470" stroke={C.cyan} strokeWidth="3" strokeDasharray="7 12" opacity=".8"/>
      <circle cx="450" cy={230+Math.sin(f/9)*10} r="10" fill={C.amber}/>
    </svg>
    <Label color={C.amber}>من هاتف واحد… إلى فيديو كامل</Label>
  </AbsoluteFill>;
};

const ProblemVisual: React.FC = () => {
  const f = useCurrentFrame();
  const cpu = 32 + Math.min(58, f * 1.3);
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:58}}>
    <div dir="rtl" style={{fontSize:54,color:C.white,fontWeight:900,textAlign:"center",marginBottom:42}}>
      الهاتف مناسب للتحكم… لا للرندر الثقيل
    </div>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-around",width:"100%",gap:22}}>
      <svg viewBox="0 0 230 410" style={{width:"34%",height:440}}>
        <PhoneGlyph x={8} y={8} scale={1.02} active/>
      </svg>
      <Panel style={{width:"58%",padding:24}}>
        <Label color={C.cyan}>LOCAL DEVICE / ANDROID · ILLUSTRATION</Label>
        <div dir="rtl" style={{fontSize:29,color:C.white,fontWeight:800,marginTop:22}}>طابور الرندر</div>
        {[0,1,2].map(i=><div key={i} style={{height:13,background:"#1A2B3D",borderRadius:9,marginTop:20,overflow:"hidden"}}>
          <div style={{height:"100%",width:Math.max(8,Math.min(100,cpu-i*24))+"%",background:i===0?C.amber:C.cyan}}/>
        </div>)}
        <div style={{fontFamily:"monospace",fontSize:24,color:C.amber,marginTop:28}}>مؤشر ضغط توضيحي</div>
        <div dir="rtl" style={{fontSize:21,color:C.muted,marginTop:13,lineHeight:1.6}}>الرندر الطويل يستهلك الذاكرة والقدرة.</div>
      </Panel>
    </div>
    <Label color={C.amber}>دع الهاتف يدير… ودع السحابة تحسب</Label>
  </AbsoluteFill>;
};

const SplitVisual: React.FC = () => {
  const f=useCurrentFrame();
  const packet=interpolate(f,[0,75],[0,1],{extrapolateRight:"clamp"});
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:65}}>
    <div dir="rtl" style={{fontSize:57,color:C.white,fontWeight:900,textAlign:"center",marginBottom:60}}>قسّم العمل… ولا تُرهق هاتفك</div>
    <svg viewBox="0 0 960 650" style={{width:"100%",height:650}}>
      <PhoneGlyph x={100} y={90} scale={.92} active/>
      <CloudGlyph x={590} y={190} active/>
      <path d="M330 300C420 190 500 190 620 290" stroke={C.cyan} strokeWidth="6" fill="none" strokeDasharray="12 14"/>
      <circle cx={330+packet*290} cy={300-Math.sin(packet*Math.PI)*105} r="13" fill={C.amber}/>
      <text x="205" y="535" fill={C.cyan} fontSize="31" textAnchor="middle">الهاتف</text>
      <text x="710" y="535" fill={C.cyan} fontSize="31" textAnchor="middle">السحابة</text>
      <text x="480" y="600" fill={C.muted} fontSize="24" textAnchor="middle">تحكم وإرسال  ←  تنفيذ ورندر</text>
    </svg>
    <Panel style={{padding:"20px 30px",width:"86%",textAlign:"center"}}>
      <Label color={C.amber}>PHONE = CONTROL  /  CLOUD = COMPUTE</Label>
    </Panel>
  </AbsoluteFill>;
};

const FlowVisual: React.FC = () => {
  const f=useCurrentFrame();
  const nodes=[
    {name:"TERMUX",detail:"ملفات وأوامر",x:125,y:90},
    {name:"GIT PUSH",detail:"رفع المشروع",x:125,y:290},
    {name:"ACTIONS RUNNER",detail:"بناء ورندر",x:125,y:490},
    {name:"ARTIFACT",detail:"ملف MP4",x:125,y:690},
    {name:"DOWNLOAD",detail:"عودة للهاتف",x:125,y:890}
  ];
  const progress=interpolate(f,[0,150],[0,1],{extrapolateRight:"clamp"});
  const active=Math.min(4,Math.floor(progress*5.001));
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:"110px 62px"}}>
    <div dir="rtl" style={{fontSize:54,color:C.white,fontWeight:900,textAlign:"center",marginBottom:36}}>رحلة الملف من يدك إلى السحابة… ثم إليك</div>
    <svg viewBox="0 0 850 1060" style={{width:"100%",height:1060}}>
      <path d="M205 90V290V490V690V890" stroke={C.line} strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d={"M205 90V"+(90+800*progress)} stroke={C.cyan} strokeWidth="8" fill="none" strokeLinecap="round"/>
      {nodes.map((node,i)=>{
        const lit=i<=active;
        return <g key={node.name} transform={"translate("+node.x+" "+node.y+")"}>
          <circle cx="80" cy="0" r="42" fill={lit?"#123C4B":"#102033"} stroke={lit?C.cyan:C.line} strokeWidth="5"/>
          <text x="80" y="10" textAnchor="middle" fill={lit?C.cyan:C.muted} fontSize="28" fontWeight="800">{String(i+1).padStart(2,"0")}</text>
          <rect x="155" y="-48" width="510" height="96" rx="18" fill={lit?"#123044":"#0A1727"} stroke={lit?C.cyan:C.line} strokeWidth="3"/>
          <text x="185" y="-5" fill={lit?C.white:C.muted} fontSize="30" fontWeight="800">{node.name}</text>
          <text x="625" y="29" textAnchor="end" fill={lit?C.amber:C.muted} fontSize="22">{node.detail}</text>
        </g>;
      })}
      <circle cx="205" cy={90+800*progress} r="14" fill={C.amber}/>
      <circle cx="205" cy={165+735*progress} r="27" fill="none" stroke={C.amber} opacity=".5" strokeWidth="3"/>
    </svg>
    <Label color={C.cyan}>TERMUX → GIT PUSH → ACTIONS → ARTIFACT → PHONE</Label>
  </AbsoluteFill>;
};

const TerminalVisual: React.FC = () => {
  const f=useCurrentFrame();
  const commands=[
    "git init",
    "gh repo create my-project --private --source=. --remote=origin --push",
    "gh workflow run video-001.yml",
    "gh run watch",
    "gh run download"
  ];
  const shown=Math.min(commands.length,Math.floor(f/27)+1);
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:58}}>
    <div dir="rtl" style={{fontSize:54,color:C.white,fontWeight:900,textAlign:"center",marginBottom:38}}>خمسة أوامر… والتحكم كله من الهاتف</div>
    <Panel style={{width:"100%",padding:24,borderColor:C.cyan+"88"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,borderBottom:"1px solid "+C.line,paddingBottom:20,marginBottom:22}}>
        <span style={{width:13,height:13,borderRadius:20,background:"#FF6B67"}}/>
        <span style={{width:13,height:13,borderRadius:20,background:C.amber}}/>
        <span style={{width:13,height:13,borderRadius:20,background:C.green}}/>
        <span style={{marginLeft:"auto",fontFamily:"monospace",fontSize:19,color:C.muted}}>TERMUX · COMMAND EXAMPLES</span>
      </div>
      <div dir="ltr" style={{textAlign:"left",fontFamily:"monospace",fontSize:20,lineHeight:1.9,overflowWrap:"anywhere"}}>
        {commands.slice(0,shown).map((command,i)=><div key={command} style={{padding:"12px 8px",marginBottom:9,background:i===shown-1?"rgba(37,217,232,.10)":"transparent",borderLeft:"3px solid "+(i===shown-1?C.cyan:C.line),color:i===shown-1?C.white:"#A8C0D3"}}>
          <span style={{color:C.green}}>$ </span>{command}
        </div>)}
        <span style={{color:C.cyan,opacity:f%18<9?1:0}}>▌</span>
      </div>
    </Panel>
    <div dir="rtl" style={{color:C.amber,fontSize:21,textAlign:"center",marginTop:28,lineHeight:1.6}}>
      أمثلة توضيحية؛ أنشئ أول commit وسجّل الدخول، وتأكد من أن workflow يدعم workflow_dispatch.
    </div>
  </AbsoluteFill>;
};

const RunnerVisual: React.FC = () => {
  const f=useCurrentFrame();
  const steps=["Checkout source","Install dependencies","Render Remotion","Upload artifact"];
  const done=Math.min(4,Math.floor(f/34)+1);
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:62}}>
    <div dir="rtl" style={{fontSize:53,color:C.white,fontWeight:900,textAlign:"center",marginBottom:45}}>السحابة تنفّذ… ثم تعيد الملف</div>
    <Panel style={{width:"100%",padding:30}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <Label color={C.cyan}>GITHUB ACTIONS / RUNNER MOCKUP</Label>
        <Label color={C.amber}>ILLUSTRATION</Label>
      </div>
      <div style={{height:5,background:C.line,marginTop:25,marginBottom:30}}>
        <div style={{height:"100%",width:done/4*100+"%",background:C.cyan}}/>
      </div>
      {steps.map((step,i)=><div key={step} style={{display:"flex",alignItems:"center",gap:18,padding:"20px 14px",marginTop:10,borderRadius:12,background:i<done?"#103044":"#0A1727",border:"1px solid "+(i<done?C.cyan:C.line)}}>
        <div style={{width:34,height:34,borderRadius:30,display:"grid",placeItems:"center",background:i<done?C.green:C.panel2,color:C.bg,fontWeight:900}}>{i<done?"✓":i+1}</div>
        <div style={{fontFamily:"monospace",fontSize:23,color:i<done?C.white:C.muted}}>{step}</div>
      </div>)}
      <div style={{marginTop:30,padding:22,borderRadius:14,border:"1px solid "+C.amber,background:"#261F14",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div><Label color={C.amber}>{done >= 4 ? "ARTIFACT READY" : "ARTIFACT / UPLOADING"}</Label><div style={{fontFamily:"monospace",fontSize:22,color:C.white,marginTop:10}}>video-001.mp4</div></div>
        <div style={{fontSize:34,color:C.amber}}>↓</div>
      </div>
    </Panel>
    <svg viewBox="0 0 850 250" style={{width:"85%",height:250,marginTop:25}}>
      <CloudGlyph x={35} y={35} active/>
      <path d="M300 130H510" stroke={C.cyan} strokeWidth="5" strokeDasharray="10 12"/>
      <circle cx={300+Math.min(210,f*4)} cy="130" r="10" fill={C.amber}/>
      <PhoneGlyph x={580} y={12} scale={.52} active/>
      <text x="165" y="235" fill={C.muted} fontSize="23" textAnchor="middle">CLOUD</text>
      <text x="635" y="235" fill={C.muted} fontSize="23" textAnchor="middle">YOUR PHONE</text>
    </svg>
  </AbsoluteFill>;
};

const LimitsVisual: React.FC = () => {
  const f=useCurrentFrame();
  const cards=[
    {n:"01",title:"GPU",body:"المشغّل القياسي CPU؛ مشاهد WebGL الثقيلة قد تبطؤ.",icon:"CPU"},
    {n:"02",title:"الدقائق",body:"استهلاك المستودعات الخاصة مرتبط بخطة حسابك.",icon:"MINUTES"},
    {n:"03",title:"المعاينة",body:"ابدأ بـ 0.5× ثم اختبر قبل 1080p.",icon:"PREVIEW"}
  ];
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",padding:58}}>
    <div dir="rtl" style={{fontSize:58,color:C.white,fontWeight:900,textAlign:"center",marginBottom:45}}>ثلاثة حدود… اعرفها قبل الرندر</div>
    {cards.map((card,i)=>{
      const opacity=interpolate(f,[i*17,i*17+20],[0,1],{extrapolateRight:"clamp"});
      return <Panel key={card.n} style={{width:"100%",padding:25,marginBottom:22,opacity,transform:"translateY("+(1-opacity)*30+"px)",borderColor:C.amber+"88"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <Label color={C.amber}>{card.n} / {card.icon}</Label>
          <div style={{fontSize:31,color:C.amber,fontWeight:900}}>{card.title}</div>
        </div>
        <div dir="rtl" style={{fontSize:27,color:C.white,lineHeight:1.7,marginTop:14}}>{card.body}</div>
      </Panel>;
    })}
    <Panel style={{width:"100%",padding:25,marginTop:6}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:22,color:C.muted}}><span>PREVIEW 0.5×</span><span>FINAL 1.0×</span></div>
      <div style={{height:13,background:C.line,borderRadius:10,marginTop:18,overflow:"hidden"}}>
        <div style={{width:Math.min(100,35+f*1.1)+"%",height:"100%",background:"linear-gradient(90deg,"+C.cyan+","+C.amber+")"}}/>
      </div>
    </Panel>
  </AbsoluteFill>;
};

const OutroVisual: React.FC = () => {
  const f=useCurrentFrame();
  const scale=interpolate(f,[0,35],[.88,1],{extrapolateRight:"clamp"});
  return <AbsoluteFill style={{justifyContent:"center",alignItems:"center",textAlign:"center"}}>
    <svg viewBox="0 0 900 420" style={{width:"85%",height:420,transform:"scale("+scale+")"}}>
      <PhoneGlyph x={90} y={20} scale={.82} active/>
      <CloudGlyph x={560} y={115} active/>
      <path d="M340 205H570" stroke={C.cyan} strokeWidth="5" strokeDasharray="9 12"/>
      <circle cx={340+Math.min(220,f*5)} cy="205" r="11" fill={C.amber}/>
    </svg>
    <div dir="rtl" style={{fontSize:57,color:C.white,fontWeight:900,lineHeight:1.6,marginTop:10}}>
      هاتفك يتحكم،<br/>والسحابة تنفّذ.
    </div>
    <div style={{width:270,height:4,background:C.cyan,margin:"35px auto"}}/>
    <div style={{fontSize:35,color:C.cyan,fontWeight:900}}>ABU MOHAMMED TECH</div>
    <Label color={C.muted}>BUILD FROM YOUR PHONE</Label>
  </AbsoluteFill>;
};

const WordCaption: React.FC<{scene: Scene}> = ({scene}) => {
  const f=useCurrentFrame();
  const active=scene.wordTimings.findIndex(word=>f>=word.startFrame&&f<word.endFrame);
  return <div dir="rtl" style={{
    position:"absolute",left:"7%",right:"7%",bottom:"7%",
    display:"flex",flexWrap:"wrap",justifyContent:"center",alignContent:"center",
    gap:"4px 10px",minHeight:112,padding:"12px 18px",borderRadius:16,
    background:"rgba(3,9,18,.84)",border:"1px solid rgba(37,217,232,.30)",
    fontFamily:"Noto Naskh Arabic,serif",fontSize:27,lineHeight:1.7,
    textAlign:"center",color:C.white
  }}>
    {scene.wordTimings.map((word,index)=>{
      const shown=f>=word.startFrame;
      const isActive=index===active;
      return <span key={index} style={{
        opacity:shown?1:.34,color:isActive?C.amber:C.white,
        fontWeight:isActive?900:600,borderBottom:isActive?"2px solid "+C.amber:"2px solid transparent"
      }}>{word.text}</span>;
    })}
  </div>;
};

const SceneContent: React.FC<{scene: Scene; index: number}> = ({scene,index}) => {
  const frame=useCurrentFrame();
  const {height}=useVideoConfig();
  const enter=interpolate(frame,[0,18],[24,0],{extrapolateRight:"clamp"});
  let visual:React.ReactNode=null;
  switch(scene.visual){
    case "hook": visual=<HookVisual/>; break;
    case "problem": visual=<ProblemVisual/>; break;
    case "split": visual=<SplitVisual/>; break;
    case "flow": visual=<FlowVisual/>; break;
    case "terminal": visual=<TerminalVisual/>; break;
    case "runner": visual=<RunnerVisual/>; break;
    case "limits": visual=<LimitsVisual/>; break;
    default: visual=<OutroVisual/>;
  }
  return <AbsoluteFill style={{overflow:"hidden",color:C.white}}>
    <Blueprint/>
    <div style={{position:"absolute",top:"5%",left:"8%",right:"8%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <Label color={C.cyan}>ABU MOHAMMED TECH</Label>
      <Label>{String(index+1).padStart(2,"0")} / 08</Label>
    </div>
    <div style={{position:"absolute",inset:0,transform:"translateY("+enter+"px)"}}>{visual}</div>
    <WordCaption scene={scene}/>
    <div style={{position:"absolute",bottom:"3%",left:"8%",right:"8%",height:2,background:C.line}}>
      <div style={{height:2,width:Math.min(100,frame/Math.max(1,scene.durationInFrames)*100)+"%",background:C.cyan}}/>
    </div>
    <div style={{position:"absolute",top:height*.11,left:"8%",right:"8%",height:1,background:"linear-gradient(90deg,transparent,"+C.cyan+"55,transparent)"}}/>
  </AbsoluteFill>;
};

export const TechCloudVideo: React.FC<TechCloudProps> = props => (
  <AbsoluteFill style={{background:C.bg}}>
    {props.scenes.map((scene,index)=>(
      <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames} name={scene.title}>
        <SceneContent scene={scene} index={index}/>
      </Sequence>
    ))}
    {props.audio ? <Audio src={staticFile(props.audio)} volume={1}/> : null}
  </AbsoluteFill>
);
