import argparse,json,subprocess
from pathlib import Path
from PIL import Image,ImageDraw,ImageOps
def run(c):subprocess.run(c,check=True)
def probe(p,exe):return json.loads(subprocess.check_output([exe,"-v","error","-show_streams","-show_format","-of","json",str(p)],text=True))
def stills(a):
 p=json.loads(Path(a.props).read_text());out=Path(a.output);out.mkdir(parents=True,exist_ok=True)
 for i,s in enumerate(p["scenes"]):
  frame=s["startFrame"]+s["durationInFrames"]//2;target=out/f"scene-{i+1:02d}.png"
  run(["npx","remotion","still","src/video001-entry.tsx","PaperHistoryVideo",str(target),f"--frame={frame}",f"--props={a.props}","--scale=0.5","--browser-executable=/usr/bin/google-chrome"])
  if not target.exists() or target.stat().st_size<3000:raise SystemExit(f"Missing still {target}")
  print("STILL_OK",target)
def contact(a):
 paths=sorted(Path(a.input).glob("scene-*.png"))
 if not paths:raise SystemExit("No scene stills")
 w,h,pad,label,cols=270,480,18,34,3;rows=(len(paths)+cols-1)//cols
 sheet=Image.new("RGB",(cols*(w+pad)+pad,rows*(h+label+pad)+pad),(225,214,190));draw=ImageDraw.Draw(sheet)
 for i,path in enumerate(paths):
  im=ImageOps.fit(Image.open(path).convert("RGB"),(w,h));x=pad+i%cols*(w+pad);y=pad+i//cols*(h+label+pad);sheet.paste(im,(x,y));draw.text((x+4,y+h+5),path.stem,fill=(30,28,24))
 Path(a.output).parent.mkdir(parents=True,exist_ok=True);sheet.save(a.output);print("CONTACT_SHEET_OK",a.output)
def verify(a):
 p=json.loads(Path(a.props).read_text());m=probe(a.video,a.ffprobe);streams=m["streams"];v=next((x for x in streams if x["codec_type"]=="video"),None);au=next((x for x in streams if x["codec_type"]=="audio"),None)
 if not v or not au:raise SystemExit("QA FAIL: video/audio stream missing (silent=false).")
 preview=a.video.endswith("preview.mp4");w,h=(540,960) if preview else (1080,1920)
 if (v["width"],v["height"])!=(w,h):raise SystemExit(f"QA FAIL dimensions {v['width']}x{v['height']}")
 if v["r_frame_rate"]!="30/1":raise SystemExit("QA FAIL FPS")
 if Path(a.video).stat().st_size<10000:raise SystemExit("QA FAIL tiny video")
 r={"status":"PASS","video":a.video,"bytes":Path(a.video).stat().st_size,"durationSeconds":float(m["format"]["duration"]),"width":v["width"],"height":v["height"],"fps":v["r_frame_rate"],"videoCodec":v.get("codec_name"),"audioCodec":au.get("codec_name"),"silent":False,"qaMode":"silent=false","scenes":len(p["scenes"]),"narrationType":p["narrationType"],"subtitles":p["subtitleTiming"]}
 Path(a.output).parent.mkdir(parents=True,exist_ok=True);Path(a.output).write_text(json.dumps(r,indent=2),encoding="utf-8");print(json.dumps(r,indent=2))
def report(a):
 q=json.loads(Path(a.qa).read_text());p=json.loads(Path(a.props).read_text())
 body=f"""# Production Report — Video 001

## Actual export
- File: {a.video}
- Status: {q['status']}
- Dimensions: {q['width']}×{q['height']}
- Frame rate: {q['fps']}
- Duration: {q['durationSeconds']:.3f} seconds
- Video codec: {q['videoCodec']}
- Audio codec: {q['audioCodec']}
- File size: {q['bytes']} bytes

## Narration and timing
- Voice: {p['narrationType']}
- Sentence segments measured using ffprobe; scenes follow measured audio.
- Word-level subtitles: ESTIMATED from sentence duration and word length; not forced-aligned.
- Scenes: {len(p['scenes'])}
- Music: none.

## Automated QA
- Final MP4 dimensions, frame rate, video/audio streams and non-empty file: PASS.
- QA mode: silent=false; audio stream required and present.
- 0.5-scale stills and preview are in qa/.
- Contact sheet generated at qa/contact-sheet.png.
- Visual review: pending manual inspection of the stills/contact sheet; automated checks do not certify artistic quality.

## Defects and fixes
- Automated QA defects: none.
- Visual defects: pending manual inspection.
- Fix loops: 0.

## Licenses and synthetic elements
- Original procedural SVG/CSS/paper textures; no stock footage.
- Music/SFX: none.
- Voice: {p['narrationType']}.
- Kareem medium model repository declares MIT; its model card refers to a training dataset and says to check the dataset URL for its license. Dataset license not independently verified.
- Noto Naskh Arabic: SIL Open Font License 1.1; bundled via @fontsource.
- No WebGL, Three.js, or external image/video services.
"""
 Path(a.report).write_text(body,encoding="utf-8");print("REPORT_WRITTEN",a.report)
def main():
 ap=argparse.ArgumentParser();sp=ap.add_subparsers(dest="cmd",required=True)
 s=sp.add_parser("stills");s.add_argument("--props",required=True);s.add_argument("--output",required=True);s.set_defaults(fn=stills)
 c=sp.add_parser("contact-sheet");c.add_argument("--input",required=True);c.add_argument("--output",required=True);c.set_defaults(fn=contact)
 v=sp.add_parser("verify");v.add_argument("--props",required=True);v.add_argument("--video",required=True);v.add_argument("--output",required=True);v.add_argument("--ffprobe",default="ffprobe");v.add_argument("--silent",default="false");v.set_defaults(fn=verify)
 r=sp.add_parser("report");r.add_argument("--video",required=True);r.add_argument("--props",required=True);r.add_argument("--report",required=True);r.add_argument("--qa",required=True);r.set_defaults(fn=report)
 a=ap.parse_args();a.fn(a)
if __name__=="__main__":main()
