"""Render the ZC Smart Digital intro (scene.html) to 1920x1080 30 fps MP4.
Usage: serve this folder over http (python -m http.server 8766), then: python render-intro.py
If narration.wav and/or music.wav exist here, they are mixed in (music ducked under the voice)."""
import json, pathlib, shutil, subprocess, sys, tempfile
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent; MEDIA = HERE.parent / "media"; MEDIA.mkdir(exist_ok=True)
URL = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8766/scene.html") + "?captions=0"
meta = json.loads((HERE / "script.json").read_text(encoding="utf-8")); DUR = float(meta["duration_s"]); FPS = 30
chrome = shutil.which("google-chrome"); tmp = pathlib.Path(tempfile.mkdtemp())
with sync_playwright() as pw:
    b = pw.chromium.launch(**({"executable_path": chrome} if chrome else {}))
    p = b.new_page(viewport={"width": 1920, "height": 1080}); p.goto(URL); p.wait_for_timeout(600)
    p.wait_for_function("[...document.images].every(i => i.complete && i.naturalWidth > 0)")  # logo loaded before any frame
    p.evaluate("w => { WARP = w; }", meta.get("warp"))
    for i in range(int(round(FPS * DUR))):
        p.evaluate(f"render({i / FPS})"); p.screenshot(path=str(tmp / f"f{i:05d}.jpg"), type="jpeg", quality=92)
    b.close()
vo, mu = HERE / "narration.wav", HERE / "music.wav"
cmd = ["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.jpg")]
if vo.exists() and mu.exists():
    cmd += ["-i", str(vo), "-i", str(mu), "-filter_complex",
            f"[2:a]volume=0.32,afade=t=out:st={DUR-3}:d=3[m];[m][1:a]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[duck];[duck][1:a]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5[a]",
            "-map", "0:v", "-map", "[a]", "-c:a", "aac", "-b:a", "192k", "-t", str(DUR)]
elif vo.exists() or mu.exists():
    cmd += ["-i", str(vo if vo.exists() else mu), "-c:a", "aac", "-b:a", "192k", "-t", str(DUR)]
cmd += ["-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(MEDIA / "zc-smart-digital-intro.mp4")]
subprocess.run(cmd, check=True); shutil.rmtree(tmp); print("done", DUR)
