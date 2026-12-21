"""Re-encode delivered video masters into web clips for public/videos.

The masters run 9-33 Mbps, which is right for a timeline and absurd for a web
page: the fourteen clips shipped as 1.25 GB and leave here as about 90 MB.

Run at author time only; the output is committed. Needs ffmpeg, which comes
from imageio-ffmpeg so nothing has to be installed system-wide:

    pip install imageio-ffmpeg av
    python scripts/encode-showreel.py <master-folder> public/videos

Each clip gets its long side capped at 1280, audio at 96k AAC, and faststart so
the moov atom leads and playback can begin before the file has arrived. A
poster frame is grabbed one second in — frame zero is usually black or a fade.

Long, busy clips hit the bitrate cap and stay large; re-run a single one with a
lower -maxrate when that happens, as the Istanbul reel needed.
"""
import json, os, glob, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import av
import imageio_ffmpeg

SRC, OUT = sys.argv[1], sys.argv[2]
FF = imageio_ffmpeg.get_ffmpeg_exe()
os.makedirs(OUT, exist_ok=True)


def slug(name):
    s = re.sub(r"\.mp4$", "", name, flags=re.I).lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def probe(f):
    with av.open(f) as c:
        v = next(s for s in c.streams if s.type == "video")
        return v.codec_context.width, v.codec_context.height, float(c.duration) / av.time_base


def run(args):
    r = subprocess.run([FF, "-y", "-loglevel", "error", *args], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr[-400:])


def job(f):
    name = os.path.basename(f)
    s = slug(name)
    w, h, dur = probe(f)
    scale = "1280:-2" if w > h else "-2:1280"
    mp4 = os.path.join(OUT, f"{s}.mp4")
    run(["-i", f, "-vf", f"scale={scale}", "-c:v", "libx264", "-crf", "28",
         "-preset", "medium", "-maxrate", "2500k", "-bufsize", "5000k",
         "-profile:v", "high", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", "-c:a", "aac", "-b:a", "96k", "-ac", "2", mp4])
    run(["-ss", "1", "-i", f, "-frames:v", "1",
         "-vf", f"scale={'640:-2' if w > h else '-2:640'}", "-q:v", "4",
         os.path.join(OUT, f"{s}.jpg")])
    return {"slug": s, "source": name, "seconds": round(dur, 1),
            "vertical": h > w, "mb": round(os.path.getsize(mp4) / 1048576, 2)}


files = sorted(glob.glob(os.path.join(SRC, "*.mp4")))
with ThreadPoolExecutor(max_workers=3) as ex:
    out = list(ex.map(job, files))

json.dump(out, open(os.path.join(OUT, "manifest.json"), "w"), indent=1)
for o in out:
    print(f"{o['slug'][:46]:<48}{o['seconds']:6.1f}s{o['mb']:7.1f} MB")
print(f"\n{len(out)} clips, {sum(o['mb'] for o in out):.0f} MB total")
