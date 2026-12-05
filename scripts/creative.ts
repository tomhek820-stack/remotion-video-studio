export type Mode="network"|"timeline"|"data"|"product"|"orbit"|"typography";
const stops=new Set(["هذا","هذه","على","إلى","من","في","عن","مع","هو","هي","the","and","for","with"]);
const words=(s:string)=>[...new Set((s.match(/[\p{L}\p{N}]{3,}/gu)||[]).filter(w=>!stops.has(w.toLowerCase())))].slice(0,6);
const mode=(s:string,i:number):Mode=>/شبك|اتصال|عقد|ذكاء اصطناعي|network|neural|\bai\b/i.test(s)?"network":/زمن|تاريخ|مراحل|خطوة|رحلة|مستقبل|timeline|history|process/i.test(s)?"timeline":/رقم|نسبة|إحصاء|قياس|بيانات|تحليل|statistics|data|percent/i.test(s)?"data":/سيار|منتج|جهاز|هاتف|product|car|device/i.test(s)?"product":/كوكب|فضاء|طاقة|ذرة|جزيء|orbit|planet|space|atom/i.test(s)?"orbit":i%2===0?"typography":"network";
const palette=(s:string)=>/بيئة|طبيعة|زراعة|eco/i.test(s)?{background:"#071A16",surface:"#12352A",primary:"#75D69A",secondary:"#D2B66D",text:"#F3FFF7"}:/سيار|سرعة|سباق|automotive/i.test(s)?{background:"#111319",surface:"#252A32",primary:"#FF5A36",secondary:"#F2C14E",text:"#FAFAFA"}:/عطر|فخامة|luxury|fashion/i.test(s)?{background:"#17110E",surface:"#30231D",primary:"#D8B477",secondary:"#F0E2C7",text:"#FFF9EF"}:/طب|صحة|علم|فضاء|science|medical|space/i.test(s)?{background:"#081526",surface:"#142D48",primary:"#57C7FF",secondary:"#A78BFA",text:"#F4F8FF"}:{background:"#07111F",surface:"#12243A",primary:"#00D5FF",secondary:"#8B7CFF",text:"#F7FAFF"};
const groupSentences=(sentences:string[],maxScenes:number):string[]=>{
 if(sentences.length<=maxScenes)return sentences;
 const size=Math.ceil(sentences.length/maxScenes),groups:string[]=[];
 for(let i=0;i<sentences.length;i+=size)groups.push(sentences.slice(i,i+size).join(" "));
 return groups;
};
export function createProject(o:{idea:string;title?:string;duration?:number;width?:number;height?:number;fps?:number;voice?:string}){
 const idea=o.idea.trim(),requestedDuration=o.duration??30,fps=o.fps??30,width=o.width??1080,height=o.height??1920;
 if(idea.length<8)throw Error("اكتب وصفاً للفكرة لا يقل عن 8 أحرف.");
 if(!Number.isFinite(requestedDuration)||requestedDuration<4||requestedDuration>600)throw Error("المدة يجب أن تكون بين 4 و600 ثانية.");
 if(![24,25,30,50,60].includes(fps))throw Error("معدل الإطارات غير مدعوم.");
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<320||height<320||width>3840||height>3840)throw Error("الأبعاد الصحيحة يجب أن تكون بين 320 و3840.");
 const totalFrames=Math.round(requestedDuration*fps),duration=totalFrames/fps;
 const sentences=idea.split(/(?<=[.!?؟؛])\s+/u).filter(Boolean),maxScenes=Math.max(1,Math.floor(duration/3));
 const selected=groupSentences(sentences.length?sentences:[idea],maxScenes),base=Math.floor(totalFrames/selected.length),scenes:any[]=[];
 let cursor=0;
 selected.forEach((text,i)=>{
  const kw=words(text),frames=i===selected.length-1?totalFrames-cursor:base;
  scenes.push({id:"scene-"+String(i+1).padStart(2,"0"),title:kw.slice(0,3).join(" · ")||"الفكرة",narration:text,purpose:i===0?"تأسيس الفكرة والسياق":i===selected.length-1?"إبراز النتيجة والأثر":"شرح التحول أو العلاقة",visualMode:mode(text+" "+kw.join(" "),i),startFrame:cursor,durationInFrames:frames,keywords:kw,nodes:kw.length>=3?kw.slice(0,5):[...kw,"الفكرة","الأثر"].slice(0,4)});
  cursor+=frames;
 });
 const title=(o.title||idea.split(/[.!?؟؛]/u)[0]).slice(0,72),script=scenes.map(s=>s.narration).join(" ");
 const language=/\p{Script=Arabic}/u.test(idea)?"ar":"en";
 const mood=/خطر|تحذير|أزمة|danger|warning|crisis/i.test(idea)?["متوتر","حاسم"]:/فرح|نجاح|احتفال|joy|success|celebration/i.test(idea)?["مشرق","احتفالي"]:["واضح","متدرج","مركز"];
 return {schemaVersion:1,project:{title,idea,language,durationSeconds:duration,width,height,fps},creativeDirection:{concept:(language==="ar"?"تصوير الفكرة كتحول بصري خاص بها: ":"A subject-led visual transformation: ")+title,visualLanguage:[...new Set(scenes.map(s=>s.visualMode))].join(" / "),mood,palette:palette(idea),typography:language==="ar"?"Arabic RTL with clear editorial hierarchy":"Editorial sans-serif with clear hierarchy",camera:height>width?"portrait layered framing with close emphasis":"wide cinematic framing with controlled push-ins",animation:"motion and pacing derived from the individual scene sequence",audio:"human voice recording prioritized; no synthetic narration is generated",rationale:"Local deterministic creative rules. No remote model or paid API is called."},storyboard:{scenes},narration:{script,recordingAsset:o.voice||null,voiceProfile:"human-male",synthetic:false},subtitles:scenes.map(s=>({startFrame:s.startFrame,endFrame:s.startFrame+s.durationInFrames,text:s.narration})),render:{codec:"h264",format:"mp4"}};
}
export function validateProject(p:any):string[]{
 const e:string[]=[];if(!p.storyboard?.scenes?.length)e.push("At least one scene is required.");
 let end=0;
 for(const s of p.storyboard.scenes){if(s.startFrame!==end)e.push("Scene timeline is not contiguous.");if(!Number.isInteger(s.durationInFrames)||s.durationInFrames<1)e.push("Scene duration must be a positive whole number of frames.");if(!s.narration?.trim())e.push("Scene narration is required.");end=s.startFrame+s.durationInFrames;}
 if(end!==p.project.durationSeconds*p.project.fps)e.push("Timeline does not cover project duration.");
 for(const cue of p.subtitles??[])if(cue.startFrame<0||cue.endFrame<=cue.startFrame)e.push("Subtitle timing is invalid.");
 return e;
}
