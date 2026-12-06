import argparse
import json
import os
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

def run(command):
    subprocess.run(command, check=True)

def probe(path, executable):
    return json.loads(subprocess.check_output([
        executable, "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)
    ], text=True))

def browser():
    return os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")

def stills(args):
    props = json.loads(Path(args.props).read_text(encoding="utf-8"))
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    for index, scene in enumerate(props["scenes"]):
        frame = scene["startFrame"] + max(0, scene["durationInFrames"] // 2)
        target = output / f"scene-{index + 1:02d}-{scene['visual']}.png"
        run(["npx", "remotion", "still", "src/video001-entry.tsx", "TechCloudVideo",
             str(target), f"--frame={frame}", f"--props={args.props}",
             "--scale=0.5", f"--browser-executable={browser()}"])
        if not target.exists() or target.stat().st_size < 3000:
            raise SystemExit(f"Missing or empty scene still: {target}")
        print("STILL_OK", target)

def contact(args):
    paths = sorted(Path(args.input).glob("scene-*.png"))
    if not paths:
        raise SystemExit("No scene stills found.")
    width, height, padding, label_height, columns = 270, 480, 18, 38, 3
    rows = (len(paths) + columns - 1) // columns
    sheet = Image.new("RGB", (columns * (width + padding) + padding,
                              rows * (height + label_height + padding) + padding),
                      (8, 15, 27))
    draw = ImageDraw.Draw(sheet)
    for index, path in enumerate(paths):
        image = ImageOps.fit(Image.open(path).convert("RGB"), (width, height))
        x = padding + (index % columns) * (width + padding)
        y = padding + (index // columns) * (height + label_height + padding)
        sheet.paste(image, (x, y))
        draw.text((x + 4, y + height + 8), path.stem, fill=(220, 238, 248))
    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    sheet.save(args.output)
    print("CONTACT_SHEET_OK", args.output, "scenes", len(paths))

def verify(args):
    props = json.loads(Path(args.props).read_text(encoding="utf-8"))
    metadata = probe(args.video, args.ffprobe)
    streams = metadata["streams"]
    video = next((stream for stream in streams if stream["codec_type"] == "video"), None)
    audio = next((stream for stream in streams if stream["codec_type"] == "audio"), None)
    if not video or not audio:
        raise SystemExit("QA FAIL: video/audio stream missing; silent=false requires audio.")
    preview = args.video.endswith("preview.mp4")
    expected = (540, 960) if preview else (1080, 1920)
    if (video["width"], video["height"]) != expected:
        raise SystemExit(f"QA FAIL: expected {expected}, got {(video['width'], video['height'])}")
    if video.get("r_frame_rate") != "30/1":
        raise SystemExit("QA FAIL: frame rate is not 30 fps.")
    duration = float(metadata["format"]["duration"])
    if duration < 45 or duration > 60:
        raise SystemExit(f"QA FAIL: duration {duration:.2f}s is outside 45–60s.")
    if Path(args.video).stat().st_size < 100_000:
        raise SystemExit("QA FAIL: output file is unexpectedly small.")
    if len(props["scenes"]) != 8:
        raise SystemExit("QA FAIL: expected eight narrative scenes.")
    result = {
        "status": "PASS", "video": args.video, "bytes": Path(args.video).stat().st_size,
        "durationSeconds": round(duration, 3), "width": video["width"], "height": video["height"],
        "fps": video["r_frame_rate"], "videoCodec": video.get("codec_name"),
        "audioCodec": audio.get("codec_name"), "audioSampleRate": audio.get("sample_rate"),
        "silent": False, "qaMode": "silent=false", "sceneCount": len(props["scenes"]),
        "narrationType": props["narrationType"], "subtitles": props["subtitleTiming"],
        "expectedAudioLUFS": -16, "audioStreamPresent": True
    }
    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    Path(args.output).write_text(json.dumps(result, indent=2), encoding="utf-8")
    print(json.dumps(result, indent=2))

def report(args):
    qa = json.loads(Path(args.qa).read_text(encoding="utf-8"))
    props = json.loads(Path(args.props).read_text(encoding="utf-8"))
    body = f"""# Production Report — Video 001

## Actual export (measured with ffprobe)
- Status: {qa['status']}
- File: {args.video}
- Dimensions: {qa['width']}×{qa['height']}
- Frame rate: {qa['fps']}
- Duration: {qa['durationSeconds']:.3f} seconds
- Video codec: {qa['videoCodec']}
- Audio codec: {qa['audioCodec']}
- Audio sample rate: {qa['audioSampleRate']} Hz
- File size: {qa['bytes']} bytes

## Narration and subtitles
- Voice: {props['narrationType']}
- Sentence durations: measured from audio segments with ffprobe.
- Word boundaries: ESTIMATED from word length within measured sentence durations; not forced-aligned.
- Scenes: {qa['sceneCount']}.
- Audio stream present: yes; QA used silent=false.

## Sound
- Original procedural pad and UI activation ticks generated by Python.
- Background pad ducked under narration with FFmpeg sidechain compression.
- Final mix normalized to target -16 LUFS integrated and -1.5 dBTP ceiling.

## Visual QA
- One still per scene at scale 0.5: in the preview QA artifact.
- Full preview at scale 0.5: in the preview QA artifact.
- Contact sheet: generated and reviewed before the final render; see QA review record.
- Final-resolution render: 1080×1920 at 30 fps.
- Automated output verification: PASS.

## Review record
- Review file: productions/video-001/qa-review.md
- Fix loops: see QA review record; maximum allowed was four.
- Defects: see QA review record.

## Licenses and publication
- Arabic font: Noto Naskh Arabic, SIL Open Font License 1.1, bundled via @fontsource.
- Voice: {props['narrationType']}; synthetic voice is not represented as human.
- Visuals and sound: original SVG/CSS and procedurally generated audio.
- No stock footage, screenshots, Three.js or WebGL.
- Not published. Delivered only as a GitHub Actions artifact.
"""
    Path(args.report).write_text(body, encoding="utf-8")
    print("REPORT_WRITTEN", args.report)

def main():
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="command", required=True)
    still = sub.add_parser("stills")
    still.add_argument("--props", required=True); still.add_argument("--output", required=True); still.set_defaults(func=stills)
    sheet = sub.add_parser("contact-sheet")
    sheet.add_argument("--input", required=True); sheet.add_argument("--output", required=True); sheet.set_defaults(func=contact)
    check = sub.add_parser("verify")
    check.add_argument("--props", required=True); check.add_argument("--video", required=True)
    check.add_argument("--output", required=True); check.add_argument("--ffprobe", default="ffprobe"); check.add_argument("--silent", choices=["false"], default="false")
    check.set_defaults(func=verify)
    report_parser = sub.add_parser("report")
    report_parser.add_argument("--video", required=True); report_parser.add_argument("--props", required=True)
    report_parser.add_argument("--report", required=True); report_parser.add_argument("--qa", required=True)
    report_parser.set_defaults(func=report)
    args = parser.parse_args()
    args.func(args)

if __name__ == "__main__":
    main()
