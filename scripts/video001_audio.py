import argparse,json,re,subprocess,shutil,wave
from pathlib import Path

VISUALS=[("ألواح وحرير","bamboo"),("ألياف الصين","fibres"),("تساي لون","screen"),("أثر أقدم","fragment"),("طريق الحرفة","route"),("سمرقند","workshop"),("بغداد","baghdad"),("انتشار الورق","spread"),("ذاكرة المعرفة","legacy")]
def probe(p,exe):
 return float(subprocess.check_output([exe,"-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(p)],text=True).strip())
def main():
 ap=argparse.ArgumentParser()
 for n in ["script","human-audio","model","config","output","props"]: ap.add_argument("--"+n,required=True)
 ap.add_argument("--ffprobe",default="ffprobe");ap.add_argument("--fps",type=int,default=30);a=ap.parse_args()
 lines=[x.strip() for x in Path(a.script).read_text(encoding="utf-8").splitlines() if x.strip() and not x.startswith("#") and re.search(r"[\u0600-\u06ff]",x)]
 if not lines: raise SystemExit("No Arabic narration lines.")
 out=Path(a.output);out.parent.mkdir(parents=True,exist_ok=True);props=Path(a.props);props.parent.mkdir(parents=True,exist_ok=True)
 human=Path(a.human_audio);is_human=human.is_file() and human.stat().st_size>1024
 work=out.parent/"segments";work.mkdir(exist_ok=True)
 if is_human:
  subprocess.run(["ffmpeg","-y","-i",str(human),"-vn","-ac","1","-ar","48000","-af","loudnorm=I=-16:TP=-1.5:LRA=11","-b:a","192k",str(out)],check=True)
  total=probe(out,a.ffprobe);weights=[len(re.sub(r"\s+","",s)) for s in lines];durations=[total*w/sum(weights) for w in weights];voice="HUMAN RECORDING"
 else:
  piper=shutil.which("piper")
  if not piper: raise SystemExit("Piper CLI missing.")
  wavs=[]
  for i,s in enumerate(lines):
   target=work/f"sentence-{i+1:02d}.wav"
   subprocess.run([piper,"--model",a.model,"--config",a.config,"--output_file",str(target),"--sentence_silence","0.08","--length_scale","0.56"],input=s+"\n",text=True,check=True)
   if not target.exists() or target.stat().st_size<1000: raise SystemExit(f"Empty Piper sentence {i+1}")
   wavs.append(target)
  durations=[probe(p,a.ffprobe) for p in wavs]
  merged=work/"merged.wav"
  with wave.open(str(wavs[0]),"rb") as first: params=first.getparams();rate=params.framerate;nch=params.nchannels;sw=params.sampwidth
  with wave.open(str(merged),"wb") as dest:
   dest.setparams(params);silence=b"\0"*int(rate*.12)*nch*sw
   for i,p in enumerate(wavs):
    with wave.open(str(p),"rb") as src:
     if src.getparams()[:3]!=params[:3]: raise SystemExit("WAV format mismatch")
     dest.writeframes(src.readframes(src.getnframes()))
    if i<len(wavs)-1: dest.writeframes(silence)
  subprocess.run(["ffmpeg","-y","-i",str(merged),"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","48000","-b:a","192k",str(out)],check=True)
  voice="SYNTHETIC — Piper Arabic Kareem"
 scenes=[];cursor=0.0
 for i,(s,d) in enumerate(zip(lines,durations)):
  gap=.12 if not is_human and i<len(lines)-1 else 0
  start=round(cursor*a.fps);frames=max(1,round((d+gap)*a.fps));words=s.split();weights=[max(1,len(w.strip("،؛.!؟:"))) for w in words];den=sum(weights);elapsed=0;timings=[]
  for w,weight in zip(words,weights):
   st=round(elapsed/den*d*a.fps);elapsed+=weight;en=round(elapsed/den*d*a.fps);timings.append({"text":w,"startFrame":st,"endFrame":max(st+1,en)})
  label,visual=VISUALS[min(i,len(VISUALS)-1)]
  scenes.append({"id":f"paper-{i+1:02d}","title":label,"caption":s,"visual":visual,"startFrame":start,"durationInFrames":frames,"wordTimings":timings,"timingLabel":"ESTIMATED"})
  cursor+=d+gap
 data={"title":"تاريخ الورق: من الصين إلى العالم الإسلامي","width":1080,"height":1920,"fps":a.fps,"durationInFrames":round(cursor*a.fps),"audio":"productions/video-001/narration.mp3","narrationType":voice,"subtitleTiming":"ESTIMATED","scenes":scenes}
 props.write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding="utf-8")
 print(json.dumps({"narration":voice,"sentences":len(lines),"durationSeconds":round(cursor,2),"frames":data["durationInFrames"]},ensure_ascii=False))
if __name__=="__main__":main()
