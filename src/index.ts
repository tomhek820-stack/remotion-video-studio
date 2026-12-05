import React from "react";
import {registerRoot,Composition,AbsoluteFill,Sequence,Audio,staticFile,useCurrentFrame,useVideoConfig,interpolate,spring} from "remotion";

type Scene={id:string;title:string;narration:string;purpose:string;visualMode:string;startFrame:number;durationInFrames:number;nodes:string[];keywords:string[]};
type Project={project:{title:string;idea:string;language:string;width:number;height:number;fps:number;durationSeconds:number};creativeDirection:{palette:{background:string;surface:string;primary:string;secondary:string;text:string};concept:string};storyboard:{scenes:Scene[]};narration:{script:string;recordingAsset:string|null};subtitles:{startFrame:number;endFrame:number;text:string}[];durationInFrames:number};

const defaults:Project={
 project:{title:"من الفكرة إلى الصورة",idea:"نحوّل الأفكار إلى تجارب بصرية",language:"ar",width:1080,height:1920,fps:30,durationSeconds:12},
 creativeDirection:{concept:"رحلة بصرية متدرجة",palette:{background:"#07111F",surface:"#12243A",primary:"#00D5FF",secondary:"#8B7CFF",text:"#F7FAFF"}},
 storyboard:{scenes:[{id:"scene-01",title:"الفكرة",narration:"نحوّل الأفكار إلى تجارب بصرية",purpose:"تقديم الفكرة",visualMode:"typography",startFrame:0,durationInFrames:360,nodes:["الفكرة","التصميم","الأثر"],keywords:["فكرة"]}]},
 narration:{script:"نحوّل الأفكار إلى تجارب بصرية",recordingAsset:null},
 subtitles:[{startFrame:0,endFrame:360,text:"نحوّل الأفكار إلى تجارب بصرية"}],durationInFrames:360
};

const GeneratedScene:React.FC<{scene:Scene;palette:Project["creativeDirection"]["palette"]}> = ({scene,palette})=>{
 const f=useCurrentFrame(),{width,height,fps}=useVideoConfig(),p=interpolate(f,[0,Math.max(1,scene.durationInFrames*.7)],[0,1],{extrapolateRight:"clamp"}),portrait=height>width;
 const nodes=scene.nodes.slice(0,5),label=(s:string)=> <span style={{fontSize:portrait?22:27,color:palette.text,fontWeight:800}}>{s}</span>;
 const cx=500,cy=300;
 return <AbsoluteFill style={{background:palette.background,justifyContent:"center",alignItems:"center",overflow:"hidden",padding:portrait?60:90}}>
  <div style={{position:"absolute",top:"12%",color:palette.secondary,fontSize:portrait?17:23,fontWeight:800}}>{scene.id.toUpperCase()} · {scene.purpose}</div>
  {scene.visualMode==="network"&&<svg viewBox="0 0 1000 600" width="100%" height="60%" style={{position:"absolute",top:"20%"}}>
   {nodes.map((n,i)=>{const a=i*Math.PI*2/nodes.length-fps*.0001*f,x=cx+Math.cos(a)*230,y=cy+Math.sin(a)*170;return <g key={n}><line x1={cx} y1={cy} x2={x} y2={y} stroke={palette.primary} strokeWidth="4" opacity=".65"/><circle cx={x} cy={y} r={24+Math.sin(f/15+i)*5} fill={palette.surface} stroke={palette.secondary} strokeWidth="4"/><text x={x} y={y+55} fill={palette.text} textAnchor="middle" fontSize="25">{n.slice(0,12)}</text></g>})}
   <circle cx={cx} cy={cy} r="38" fill={palette.primary}/></svg>}
  {scene.visualMode==="timeline"&&<div style={{position:"absolute",top:"38%",width:"85%",display:"flex",justifyContent:"space-around",alignItems:"center"}}>
   <div style={{position:"absolute",height:5,left:"5%",right:"5%",background:palette.primary,transform:"scaleX("+p+")",transformOrigin:"right"}}/>
   {nodes.map((n,i)=><div key={n} style={{zIndex:1,textAlign:"center",opacity:interpolate(f,[i*10,i*10+20],[0,1],{extrapolateRight:"clamp"})}}><div style={{width:30,height:30,borderRadius:30,background:palette.primary,margin:"0 auto 18px"}}/>{label(n)}</div>)}
  </div>}
  {scene.visualMode==="data"&&<div style={{position:"absolute",top:"27%",height:"40%",width:"78%",display:"flex",alignItems:"end",gap:15,justifyContent:"space-evenly"}}>{nodes.map((n,i)=><div key={n} style={{height:((25+(n.length*17+i*11)%65)*p)+"%",flex:1,background:"linear-gradient(180deg,"+palette.primary+","+palette.secondary+")",borderRadius:14,display:"grid",placeItems:"end center",padding:8}}>{label(n)}</div>)}</div>}
  {scene.visualMode==="product"&&<div style={{position:"absolute",top:"25%",width:portrait?"64%":"44%",height:"38%",borderRadius:50,background:"linear-gradient(145deg,"+palette.surface+","+palette.background+")",border:"2px solid "+palette.primary,boxShadow:"0 35px 90px "+palette.primary+"44",display:"grid",placeItems:"center",transform:"perspective(800px) rotateY("+Math.sin(f/30)*8+"deg) scale("+(.85+.15*p)+")"}}><div style={{width:"60%",height:"60%",border:"3px solid "+palette.secondary,borderRadius:"50%",display:"grid",placeItems:"center",fontSize:50,color:palette.primary,fontWeight:900}}>{nodes[0]?.slice(0,2)}</div></div>}
  {scene.visualMode==="orbit"&&<svg viewBox="0 0 1000 600" width="100%" height="65%" style={{position:"absolute",top:"18%"}}>{[0,1,2].map(i=><ellipse key={i} cx="500" cy="300" rx={150+i*90} ry={70+i*45} fill="none" stroke={i%2?palette.secondary:palette.primary} strokeWidth="3" transform={"rotate("+(i*50+f*.5)+" 500 300)"}/>)}<circle cx="500" cy="300" r="42" fill={palette.primary}/>{nodes.map((n,i)=>{const a=f*.02+i*6.28/nodes.length,x=500+Math.cos(a)*(190+i*28),y=300+Math.sin(a)*(95+i*15);return <g key={n}><circle cx={x} cy={y} r="15" fill={palette.secondary}/><text x={x} y={y+38} fill={palette.text} textAnchor="middle" fontSize="22">{n}</text></g>})}</svg>}
  {(scene.visualMode==="typography"||!["network","timeline","data","product","orbit"].includes(scene.visualMode))&&<div dir="auto" style={{position:"absolute",top:"31%",width:"85%",textAlign:"center",fontSize:portrait?58:78,fontWeight:950,lineHeight:1.5,color:palette.text,opacity:p,transform:"translateY("+(1-p)*55+"px)",textShadow:"0 12px 50px "+palette.primary+"55"}}>{scene.title}<div style={{height:5,width:p*60+"%",background:palette.primary,margin:"28px auto"}}/><div style={{fontSize:portrait?23:30,color:palette.secondary}}>{nodes.join("  •  ")}</div></div>}
  <div dir="auto" style={{position:"absolute",bottom:"14%",width:"86%",textAlign:"center",fontSize:portrait?26:35,lineHeight:1.7,fontWeight:800,color:palette.text}}>{scene.narration}</div>
  <div style={{position:"absolute",bottom:"7%",height:4,width:"78%",background:palette.surface}}><div style={{height:"100%",width:p*100+"%",background:palette.primary}}/></div>
 </AbsoluteFill>
};

const Video:React.FC<Project>=(props)=>{
 const {palette}=props.creativeDirection;
 return <AbsoluteFill style={{background:palette.background,fontFamily:"Arial,'Noto Sans Arabic',sans-serif"}}>
  {props.storyboard.scenes.map(s=><Sequence key={s.id} from={s.startFrame} durationInFrames={s.durationInFrames} name={s.title}><GeneratedScene scene={s} palette={palette}/></Sequence>)}
  {props.narration.recordingAsset?<Audio src={staticFile(props.narration.recordingAsset)} volume={1}/>:null}
  {props.subtitles.map((c,i)=><Sequence key={"subtitle-"+i} from={c.startFrame} durationInFrames={c.endFrame-c.startFrame}><div dir="rtl" style={{position:"absolute",bottom:"6%",left:"8%",width:"84%",textAlign:"center",padding:18,borderRadius:14,background:"#030812dd",border:"1px solid "+palette.primary+"88",color:"#fff",fontSize:props.project.width<1200?23:32,fontWeight:800}}>{c.text}</div></Sequence>)}
 </AbsoluteFill>
};
const SmokeTest:React.FC=()=>{const f=useCurrentFrame();return <AbsoluteFill style={{background:"#07111F",justifyContent:"center",alignItems:"center",color:"white",fontSize:64,fontWeight:900}}>RENDER OK · {f}</AbsoluteFill>};
const Root:React.FC=()=> <><Composition id="MainComposition" component={Video} defaultProps={defaults} durationInFrames={defaults.durationInFrames} fps={30} width={1080} height={1920} calculateMetadata={({props})=>{const p=props as Project;return {durationInFrames:p.durationInFrames,fps:p.project.fps,width:p.project.width,height:p.project.height}}}/><Composition id="SmokeTest" component={SmokeTest} durationInFrames={30} fps={30} width={1280} height={720}/></>;
registerRoot(Root);
