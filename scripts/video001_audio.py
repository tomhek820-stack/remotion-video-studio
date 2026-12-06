import argparse
import json
import math
import re
import shutil
import struct
import subprocess
import wave
from pathlib import Path

VISUALS = [
    ("السؤال", "hook"),
    ("حدود الهاتف", "problem"),
    ("تقسيم العمل", "split"),
    ("مسار التنفيذ", "flow"),
    ("أوامر حقيقية", "terminal"),
    ("العامل السحابي", "runner"),
    ("حدود يجب معرفتها", "limits"),
    ("الخلاصة", "outro"),
]

def probe(path, exe):
    return float(subprocess.check_output([
        exe, "-v", "error", "-show_entries", "format=duration",
        "-of", "default=nw=1:nk=1", str(path)
    ], text=True).strip())

def run(cmd, **kwargs):
    subprocess.run(cmd, check=True, **kwargs)

def write_sound_beds(pad_path, ui_path, duration, scene_starts, fps):
    rate = 48000
    total = max(1, int(math.ceil(duration * rate)))
    pad_path.parent.mkdir(parents=True, exist_ok=True)
    ui_path.parent.mkdir(parents=True, exist_ok=True)
    events = [max(0, int(t * rate)) for t in scene_starts]
    # Five extra activations follow the five nodes in the hero flow.
    flow_start = scene_starts[3] if len(scene_starts) > 3 else 0
    events += [int((flow_start + 0.65 * i) * rate) for i in range(5)]
    events = sorted(set(events))
    with wave.open(str(pad_path), "wb") as pad, wave.open(str(ui_path), "wb") as ui:
        for out in (pad, ui):
            out.setnchannels(2)
            out.setsampwidth(2)
            out.setframerate(rate)
        pad_frames = bytearray()
        ui_frames = bytearray(total * 4)
        for n in range(total):
            t = n / rate
            fade = min(1.0, t / 1.4, max(0.0, (duration - t) / 1.8))
            signal = (0.020 * math.sin(2 * math.pi * 110 * t)
                      + 0.012 * math.sin(2 * math.pi * 164.81 * t)
                      + 0.008 * math.sin(2 * math.pi * 220 * t)) * fade
            sample = max(-32767, min(32767, int(signal * 32767)))
            pad_frames.extend(struct.pack("<hh", sample, sample))
        for event in events:
            for k in range(int(rate * 0.095)):
                at = event + k
                if at >= total:
                    continue
                env = max(0.0, 1 - k / (rate * 0.095))
                t = k / rate
                tone = (0.16 * math.sin(2 * math.pi * 920 * t)
                        + 0.07 * math.sin(2 * math.pi * 1380 * t)) * env
                val = int(max(-1, min(1, tone)) * 32767)
                struct.pack_into("<hh", ui_frames, at * 4, val, val)
        pad.writeframes(pad_frames)
        ui.writeframes(ui_frames)

def main():
    ap = argparse.ArgumentParser()
    for name in ["script", "human-audio", "model", "config", "output", "props"]:
        ap.add_argument("--" + name, required=True)
    ap.add_argument("--ffprobe", default="ffprobe")
    ap.add_argument("--ffmpeg", default="ffmpeg")
    ap.add_argument("--fps", type=int, default=30)
    args = ap.parse_args()

    lines = [line.strip() for line in Path(args.script).read_text(encoding="utf-8").splitlines()
             if line.strip() and not line.startswith("#")
             and re.search(r"[\u0600-\u06ff]", line)]
    if not lines:
        raise SystemExit("No Arabic narration lines.")

    out = Path(args.output)
    out.parent.mkdir(parents=True, exist_ok=True)
    props_path = Path(args.props)
    props_path.parent.mkdir(parents=True, exist_ok=True)
    human = Path(args.human_audio)
    is_human = human.is_file() and human.stat().st_size > 1024
    work = out.parent / "segments"
    work.mkdir(exist_ok=True)

    if is_human:
        voice_path = work / "voice-source.mp3"
        run([args.ffmpeg, "-y", "-i", str(human), "-vn", "-ac", "1", "-ar", "48000",
             "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-b:a", "192k", str(voice_path)])
        total_voice = probe(voice_path, args.ffprobe)
        weights = [len(re.sub(r"\s+", "", line)) for line in lines]
        durations = [total_voice * weight / sum(weights) for weight in weights]
        voice_label = "HUMAN RECORDING"
    else:
        piper = shutil.which("piper")
        if not piper:
            raise SystemExit("Piper CLI missing.")
        wavs = []
        for i, line in enumerate(lines):
            target = work / f"sentence-{i + 1:02d}.wav"
            run([piper, "--model", args.model, "--config", args.config,
                 "--output_file", str(target), "--sentence_silence", "0.08",
                 "--length_scale", "0.52"], input=line + "\n", text=True)
            if not target.exists() or target.stat().st_size < 1000:
                raise SystemExit(f"Empty Piper sentence {i + 1}")
            wavs.append(target)
        durations = [probe(path, args.ffprobe) for path in wavs]
        raw_voice = work / "voice-source.wav"
        with wave.open(str(wavs[0]), "rb") as first:
            params = first.getparams()
        with wave.open(str(raw_voice), "wb") as merged:
            merged.setparams(params)
            silence = b"\0" * int(params.framerate * 0.10) * params.nchannels * params.sampwidth
            for i, path in enumerate(wavs):
                with wave.open(str(path), "rb") as source:
                    if source.getparams()[:3] != params[:3]:
                        raise SystemExit("Piper WAV format mismatch.")
                    merged.writeframes(source.readframes(source.getnframes()))
                if i < len(wavs) - 1:
                    merged.writeframes(silence)
        voice_path = work / "voice-source.mp3"
        run([args.ffmpeg, "-y", "-i", str(raw_voice), "-ar", "48000",
             "-b:a", "192k", str(voice_path)])
        voice_label = "SYNTHETIC — Piper Arabic Kareem"

    # Keep the full narration in the requested 45–60 second range.
    content_duration = sum(durations) + (0.10 * (len(durations) - 1) if not is_human else 0)
    if content_duration < 45 or content_duration > 60:
        raise SystemExit(f"Narration duration {content_duration:.2f}s is outside the 45–60s target; adjust voice speed or recording.")

    scenes = []
    cursor = 0.0
    for i, (line, duration) in enumerate(zip(lines, durations)):
        gap = 0.10 if not is_human and i < len(lines) - 1 else 0
        start_frame = round(cursor * args.fps)
        scene_frames = max(1, round((duration + gap) * args.fps))
        words = line.split()
        weights = [max(1, len(word.strip("،؛.!؟:،"))) for word in words]
        total_weight = sum(weights)
        elapsed = 0
        word_timings = []
        for word, weight in zip(words, weights):
            word_start = round(elapsed / total_weight * duration * args.fps)
            elapsed += weight
            word_end = round(elapsed / total_weight * duration * args.fps)
            word_timings.append({
                "text": word,
                "startFrame": word_start,
                "endFrame": max(word_start + 1, word_end)
            })
        title, visual = VISUALS[min(i, len(VISUALS) - 1)]
        scenes.append({
            "id": f"tech-{i + 1:02d}", "title": title, "caption": line,
            "visual": visual, "startFrame": start_frame,
            "durationInFrames": scene_frames, "wordTimings": word_timings,
            "timingLabel": "ESTIMATED"
        })
        cursor += duration + gap

    total_frames = round(cursor * args.fps)
    audio_rel = "productions/video-001/narration.mp3"
    pad = work / "procedural-pad.wav"
    ui = work / "ui-activation.wav"
    scene_starts = [scene["startFrame"] / args.fps for scene in scenes]
    write_sound_beds(pad, ui, cursor, scene_starts, args.fps)
    mixed = out.parent / "mixed-final.mp3"
    run([args.ffmpeg, "-y", "-i", str(voice_path), "-i", str(pad), "-i", str(ui),
         "-filter_complex",
         "[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=1.0,asplit=2[voiceDuck][voice];"
         "[1:a]aresample=48000,pan=stereo|c0=c0|c1=c1,volume=0.34[bed];"
         "[bed][voiceDuck]sidechaincompress=threshold=0.025:ratio=9:attack=20:release=320[ducked];"
         "[2:a]aresample=48000,pan=stereo|c0=c0|c1=c1,volume=0.42[ticks];"
         "[voice][ducked][ticks]amix=inputs=3:duration=first:dropout_transition=2:normalize=0,"
         "loudnorm=I=-16:TP=-1.5:LRA=11[mix]",
         "-map", "[mix]", "-ar", "48000", "-c:a", "libmp3lame", "-b:a", "192k", str(mixed)])
    final_audio = out.parent / "narration-mix.mp3"
    shutil.copy2(mixed, final_audio)
    out.write_bytes(final_audio.read_bytes())

    # Word-by-word SRT cues use estimated intra-sentence boundaries.
    srt_lines = []
    cue_index = 1
    for scene in scenes:
        for word in scene["wordTimings"]:
            begin = (scene["startFrame"] + word["startFrame"]) / args.fps
            finish = (scene["startFrame"] + word["endFrame"]) / args.fps
            def stamp(seconds):
                millis = int(round(seconds * 1000))
                hh, rem = divmod(millis, 3600000)
                mm, rem = divmod(rem, 60000)
                ss, ms = divmod(rem, 1000)
                return f"{hh:02}:{mm:02}:{ss:02},{ms:03}"
            srt_lines += [str(cue_index), f"{stamp(begin)} --> {stamp(finish)}", word["text"], ""]
            cue_index += 1
    Path("productions/video-001/subtitles.srt").write_text("\n".join(srt_lines), encoding="utf-8")

    props = {
        "title": "ابنِ وارندر مشروعاً كاملاً من جوالك",
        "width": 1080, "height": 1920, "fps": args.fps,
        "durationInFrames": total_frames, "audio": audio_rel,
        "narrationType": voice_label, "subtitleTiming": "ESTIMATED",
        "scenes": scenes
    }
    props_path.write_text(json.dumps(props, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({
        "voice": voice_label, "sentences": len(lines),
        "durationSeconds": round(cursor, 2), "frames": total_frames,
        "subtitleTiming": "ESTIMATED", "audioTargetLUFS": -16,
        "proceduralPad": True, "uiActivationTicks": len(scene_starts) + 5
    }, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
