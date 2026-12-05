import {mkdir,stat,readFile,writeFile} from "node:fs/promises";
import {resolve,dirname} from "node:path";
import {spawnSync} from "node:child_process";
import {createProject,validateProject} from "./creative";

async function main(){
 const a=process.argv.slice(2),v=(k:string,d?:string)=>{const i=a.indexOf("--"+k);return i<0?d:a[i+1]},idea=v("idea");
 if(!idea)throw Error('Usage: npm run produce -- --idea "..." [--duration 30] [--voice audio/narration.webm] [--output out/final.mp4]');
 const p=createProject({idea,title:v("title"),duration:Number(v("duration","30")),width:Number(v("width","1080")),height:Number(v("height","1920")),fps:Number(v("fps","30")),voice:v("voice")});
 const errors=validateProject(p);if(errors.length)throw Error("Project validation failed: "+errors.join("; "));
 const out=resolve(v("output","out/final.mp4")!),props=resolve(dirname(out),"production-props.json");
 await mkdir(dirname(out),{recursive:true});
 await writeFile(props,JSON.stringify({...p,durationInFrames:p.project.durationSeconds*p.project.fps},null,2));
 const cmd=process.platform==="win32"?"npx.cmd":"npx",renderArgs=["remotion","render","src/index.tsx","MainComposition",out,"--props="+props,"--codec=h264"];
 const browser=process.env.CHROME_PATH||process.env.REMOTION_BROWSER_EXECUTABLE;if(browser)renderArgs.push("--browser-executable="+browser);
 const result=spawnSync(cmd,renderArgs,{stdio:"inherit"});
 if(result.status!==0)throw Error("Remotion render failed (exit "+result.status+").");
 const info=await stat(out),data=await readFile(out);
 if(info.size<1024||data.toString("ascii",4,8)!=="ftyp")throw Error("Rendered output failed MP4 integrity verification.");
 console.log(JSON.stringify({status:"verified",output:out,bytes:info.size,scenes:p.storyboard.scenes.length,durationSeconds:p.project.durationSeconds},null,2));
}
main().catch((error:unknown)=>{console.error(error);process.exitCode=1;});
