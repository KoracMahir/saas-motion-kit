# RENDER.md — comic-stil

Master: 1920×1080, H.264, 30 fps, **64.000 s**, AAC SFX, no VO.

Composition: `films/comic-stil/index.html` (seek-safe GSAP timeline, `data-duration="64"`).

## Commands that produced the MP4

From repo root `saas-motion-kit`, on branch `cursor/rnv3-comic-stil-3c22`:

```bash
# 1. Warm SFX (C major marimba / woodblock)
python3 tools/warm_sfx.py films/comic-stil/sfx
ffmpeg -y -i films/comic-stil/sfx/pop.wav -af "asetrate=48000*1.12,aresample=48000" films/comic-stil/sfx/pop-hi.wav
ffmpeg -y -i films/comic-stil/sfx/pop.wav -af "asetrate=48000*0.92,aresample=48000" films/comic-stil/sfx/pop-lo.wav

# 2. Silent 1080p master (HyperFrames 0.10.15, landscape = 1920×1080)
cd films/comic-stil
npx --yes hyperframes@0.10.15 render --resolution landscape --quality delivery --fps 30 --browser-timeout 180 -o renders/comic-stil-silent.mp4

# 3. Mix SFX + loudnorm I=-14
bash mix_sfx.sh renders/comic-stil-silent.mp4 renders/comic-stil.mp4
```

ffprobe on the mixed file (2026-12-06):

```
duration=64.000000
width=1920 height=1080
codec_name=h264
r_frame_rate=30/1
nb_frames=1920
audio: aac 48000 Hz mono
```

Rendered at 1080p (not 4K). `tools/deliver.sh` is a downscaler; it was not needed.

## Stills

```bash
cd films/comic-stil
timeout 45s google-chrome --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --force-device-scale-factor=1 --allow-file-access-from-files --screenshot=process-in-one-picture.png file://$PWD/process.html
timeout 45s google-chrome --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --force-device-scale-factor=1 --allow-file-access-from-files --screenshot=theme-still.png file://$PWD/theme-still.html
npx --yes hyperframes@0.10.15 snapshot --at 2,9,18,26,35,44,52,62 --timeout 90000
```

## Variety

```bash
python3 tools/variety_audit.py films/comic-stil/STORYBOARD.md --history ~/.motion-ledger.json
python3 tools/variety_audit.py films/comic-stil/STORYBOARD.md --history ~/.motion-ledger.json --append "comic-stil" --theme 089
```
