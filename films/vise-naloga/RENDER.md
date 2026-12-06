# RENDER — vise-naloga

Duration target: 64 s (60–70 s). 1920×1080. SFX only.

HyperFrames project lives in `films/vise-naloga/` (`hyperframes.json`, seek-safe GSAP on `window.__timelines.main`).

`npx hyperframes render` may hang on long CLI sessions in this environment. Equivalent seek-safe path:

```bash
python3 tools/warm_sfx.py films/vise-naloga/sfx
python3 films/vise-naloga/mix_sfx.py
cd films/vise-naloga
python3 -m http.server 8766 --bind 127.0.0.1
# other terminal:
npm install playwright@1.65.2
node render.mjs renders/vise-naloga-silent.mp4 http://127.0.0.1:8766/index.html
ffmpeg -y -i renders/vise-naloga-silent.mp4 -i sfx/bed-64s.wav \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -profile:v high \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 \
  -shortest -movflags +faststart renders/vise-naloga-1920x1080.mp4
```

`render.mjs` seeks `window.__seek` at 30 fps and pipes JPEGs to ffmpeg. Composition is GSAP, paused, seek-safe.

Stills:

```bash
google-chrome --headless --disable-gpu --no-sandbox --window-size=1920,1080 \
  --virtual-time-budget=4000 --screenshot=process-in-one-picture.png \
  http://127.0.0.1:8766/stills/process.html
google-chrome --headless --disable-gpu --no-sandbox --window-size=1920,1080 \
  --virtual-time-budget=4000 --screenshot=theme-still.png \
  http://127.0.0.1:8766/stills/theme.html
```

`tools/deliver.sh` was not required: the composition is authored at 1920×1080.
