import os
import sys
from pathlib import Path
import av
from faster_whisper import WhisperModel
from deep_translator import GoogleTranslator

# PyAV >= 16 removed the `metadata_errors` keyword argument used by faster-whisper 1.2.x
_orig_av_open = av.open
def _patched_av_open(*args, **kwargs):
    kwargs.pop("metadata_errors", None)
    return _orig_av_open(*args, **kwargs)
av.open = _patched_av_open

BASE_DIR = Path(__file__).resolve().parent.parent
MEDIA_DIR = BASE_DIR / "Curso de Resina Epoxica"

VIDEO_FOLDERS = [
    MEDIA_DIR / "Curso completo Bisutería",
    MEDIA_DIR / "Curso completo Pisos",
    MEDIA_DIR / "Ideas De Trabajos",
    MEDIA_DIR / "Tutorial_Resina_Mesa_y_Pisos",
]


def format_timestamp(seconds: float) -> str:
    hours = int(seconds // 3600)
    minutes = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    millis = int(round((seconds - int(seconds)) * 1000))
    if millis == 1000:
        secs += 1
        millis = 0
    return f"{hours:02d}:{minutes:02d}:{secs:02d}.{millis:03d}"


def parse_vtt(vtt_path: Path):
    cues = []
    content = vtt_path.read_text(encoding="utf-8")
    blocks = content.strip().split("\n\n")
    for block in blocks:
        lines = [line.strip() for line in block.splitlines() if line.strip()]
        if not lines or lines[0].startswith("WEBVTT"):
            continue
        if "-->" in lines[0]:
            timestamp = lines[0]
            text = " ".join(lines[1:])
            cues.append((timestamp, text))
    return cues


def write_vtt(vtt_path: Path, cues):
    lines = ["WEBVTT", ""]
    for timestamp, text in cues:
        lines.append(timestamp)
        lines.append(text.strip())
        lines.append("")
    vtt_path.write_text("\n".join(lines), encoding="utf-8")


def main():
    mp4_files = []
    for folder in VIDEO_FOLDERS:
        if folder.exists():
            mp4_files.extend(sorted(folder.glob("*.mp4")))

    total = len(mp4_files)
    print(f"Found {total} MP4 files to process.", flush=True)
    if total == 0:
        return

    model = None
    translator = GoogleTranslator(source="en", target="fr")

    for idx, mp4_path in enumerate(mp4_files, start=1):
        en_vtt = mp4_path.with_suffix(".en.vtt")
        fr_vtt = mp4_path.with_suffix(".fr.vtt")

        if en_vtt.exists() and fr_vtt.exists():
            print(f"[{idx}/{total}] Skipping (already exists): {mp4_path.name}", flush=True)
            continue

        print(f"[{idx}/{total}] Processing: {mp4_path.name}", flush=True)

        if not en_vtt.exists():
            if model is None:
                print("Loading faster-whisper 'small' model...", flush=True)
                model = WhisperModel("small", device="cpu", compute_type="int8")

            try:
                segments, _ = model.transcribe(str(mp4_path), task="translate")
                en_cues = []
                for seg in segments:
                    ts = f"{format_timestamp(seg.start)} --> {format_timestamp(seg.end)}"
                    text = seg.text.strip()
                    if text:
                        en_cues.append((ts, text))
            except Exception as exc:
                print(f"  [warn] Skipping audio transcription ({mp4_path.name}): {exc}", flush=True)
                continue
            write_vtt(en_vtt, en_cues)
            print(f"  -> Generated EN: {en_vtt.name} ({len(en_cues)} cues)", flush=True)
        else:
            en_cues = parse_vtt(en_vtt)

        if not fr_vtt.exists():
            fr_cues = []
            for ts, text in en_cues:
                try:
                    fr_text = translator.translate(text) or text
                except Exception as exc:
                    print(f"  [warn] Translation error for cue '{text[:30]}...': {exc}", flush=True)
                    fr_text = text
                fr_cues.append((ts, fr_text))
            write_vtt(fr_vtt, fr_cues)
            print(f"  -> Generated FR: {fr_vtt.name} ({len(fr_cues)} cues)", flush=True)

    print("Subtitle generation complete.", flush=True)


if __name__ == "__main__":
    main()
