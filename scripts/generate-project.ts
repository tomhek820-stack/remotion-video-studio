import {mkdir,writeFile} from "node:fs/promises";
import {resolve,dirname} from "node:path";
import {createProject,validateProject} from "./creative";

async function main(){
 const a=process.argv.slice(2),v=(k:string,d?:string)=>{const i=a.indexOf("--"+k);return i<0?d:a[i+1]},idea=v("idea");
 if(!idea)throw Error('Usage: npm run generate -- --idea "..." [--duration 30] [--voice audio/narration.webm]');
 const p=createProject({idea,title:v("title"),duration:Number(v("duration","30")),width:Number(v("width","1080")),height:Number(v("height","1920")),fps:Number(v("fps","30")),voice:v("voice")});
 const errors=validateProject(p);if(errors.length)throw Error(errors.join("\n"));
 const out=resolve(v("output","out/project.json")!);
 await mkdir(dirname(out),{recursive:true});
 await writeFile(out,JSON.stringify({...p,durationInFrames:p.project.durationSeconds*p.project.fps},null,2));
 console.log(JSON.stringify({output:out,scenes:p.storyboard.scenes.length,visualModes:p.storyboard.scenes.map(s=>s.visualMode)},null,2));
}
main().catch((error:unknown)=>{console.error(error);process.exitCode=1;});
