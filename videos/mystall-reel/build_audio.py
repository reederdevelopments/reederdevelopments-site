import asyncio
import json
import os
import subprocess
import edge_tts
import whisper

ASSETS_DIR = os.path.join(os.path.dirname(__file__), "assets")
os.makedirs(ASSETS_DIR, exist_ok=True)

LINES = [
    {
        "id": "line1",
        "speaker": "NEIL",
        "voice": "en-ZA-LukeNeural",
        "rate": "+8%",
        "pitch": "+0Hz",
        "text": "Wait, you cleared a hundred and forty-eight market orders with zero Wi-Fi and zero cash mistakes?"
    },
    {
        "id": "line2",
        "speaker": "MYSTALL AI",
        "voice": "en-ZA-LeahNeural",
        "rate": "+12%",
        "pitch": "+18Hz",
        "text": "Easy! I turned your phone into MyStall P O S. Tap items once, and I calculate three-for-one-hundred combos automatically!"
    },
    {
        "id": "line3",
        "speaker": "NEIL",
        "voice": "en-ZA-LukeNeural",
        "rate": "+10%",
        "pitch": "+0Hz",
        "text": "Even when six customers hand my helper two-hundred-rand notes in the lunch rush?"
    },
    {
        "id": "line4",
        "speaker": "MYSTALL AI",
        "voice": "en-ZA-LeahNeural",
        "rate": "+12%",
        "pitch": "+18Hz",
        "text": "One tap shows exact change, sends a WhatsApp receipt, and balances your cash-up. Download MyStall free on Google Play!"
    }
]

async def gen_lines():
    segments_meta = []
    current_offset = 0.25  # start at 0.25s
    concat_inputs = []

    # Generate 0.25s initial silence
    sil_start = os.path.join(ASSETS_DIR, "sil_start.wav")
    subprocess.run([
        "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono",
        "-t", "0.25", sil_start
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    concat_inputs.append(sil_start)

    sil_gap = os.path.join(ASSETS_DIR, "sil_gap.wav")
    subprocess.run([
        "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono",
        "-t", "0.20", sil_gap
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    for idx, line in enumerate(LINES):
        raw_mp3 = os.path.join(ASSETS_DIR, f"{line['id']}_raw.mp3")
        trimmed_wav = os.path.join(ASSETS_DIR, f"{line['id']}.wav")
        comm = edge_tts.Communicate(line["text"], line["voice"], rate=line["rate"], pitch=line["pitch"])
        await comm.save(raw_mp3)

        # Trim leading/trailing silence using ffmpeg silenceremove
        subprocess.run([
            "ffmpeg", "-y", "-i", raw_mp3,
            "-af", "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,areverse",
            "-ar", "44100", "-ac", "1", trimmed_wav
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

        # Get exact duration via ffprobe
        res = subprocess.run([
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", trimmed_wav
        ], capture_output=True, text=True, check=True)
        dur = float(res.stdout.strip())

        segments_meta.append({
            "id": line["id"],
            "speaker": line["speaker"],
            "text": line["text"],
            "start": round(current_offset, 3),
            "end": round(current_offset + dur, 3),
            "duration": round(dur, 3)
        })
        concat_inputs.append(trimmed_wav)
        current_offset += dur
        if idx < len(LINES) - 1:
            concat_inputs.append(sil_gap)
            current_offset += 0.20

    # Add 0.6s tail silence
    sil_end = os.path.join(ASSETS_DIR, "sil_end.wav")
    subprocess.run([
        "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono",
        "-t", "0.60", sil_end
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    concat_inputs.append(sil_end)
    total_duration = round(current_offset + 0.60, 2)

    # Concatenate into voiceover.mp3
    filter_inputs = []
    for f in concat_inputs:
        filter_inputs.extend(["-i", f])
    n = len(concat_inputs)
    filter_str = "".join(f"[{i}:a]" for i in range(n)) + f"concat=n={n}:v=0:a=1[outa]"
    vo_mp3 = os.path.join(ASSETS_DIR, "voiceover.mp3")
    subprocess.run([
        "ffmpeg", "-y", *filter_inputs,
        "-filter_complex", filter_str,
        "-map", "[outa]", "-c:a", "libmp3lame", "-q:a", "2", vo_mp3
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # Also synthesize subtle pleasant UI pop / chime & ambient background synth pad using FFmpeg lavfi!
    bgm_mp3 = os.path.join(ASSETS_DIR, "bgm.mp3")
    subprocess.run([
        "ffmpeg", "-y",
        "-f", "lavfi", "-i", f"sine=frequency=220:duration={total_duration}",
        "-f", "lavfi", "-i", f"sine=frequency=329.63:duration={total_duration}",
        "-f", "lavfi", "-i", f"sine=frequency=440:duration={total_duration}",
        "-filter_complex",
        f"[0:a][1:a][2:a]amix=inputs=3:duration=first,lowpass=f=600,tremolo=f=2.0:d=0.3,volume=0.06,afade=t=in:st=0:d=0.8,afade=t=out:st={total_duration-1.2}:d=1.2[bgm]",
        "-map", "[bgm]", "-c:a", "libmp3lame", "-q:a", "3", bgm_mp3
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    print("Running Whisper word-level transcription on voiceover.mp3...")
    model = whisper.load_model("base.en")
    result = model.transcribe(vo_mp3, word_timestamps=True)

    words = []
    for seg in result.get("segments", []):
        for w in seg.get("words", []):
            words.append({
                "word": w["word"].strip(),
                "start": round(float(w["start"]), 3),
                "end": round(float(w["end"]), 3)
            })

    out_data = {
        "total_duration": total_duration,
        "lines": segments_meta,
        "whisper_words": words
    }
    with open(os.path.join(os.path.dirname(__file__), "transcript.json"), "w", encoding="utf-8") as f:
        json.dump(out_data, f, indent=2)
    print(json.dumps(out_data, indent=2))

if __name__ == "__main__":
    asyncio.run(gen_lines())
