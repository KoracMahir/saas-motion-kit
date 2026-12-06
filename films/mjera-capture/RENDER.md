# Render — Radni nalozi first films

Masters live in this repo and in
`/cursor/stores/self/media/radni-nalozi-first-films/`.

Scenario used: Stolarija Hadžić · nalog **Tri kuhinje za apartmane**
(ORD-00003) · polje **Širina** `180 cm` → `185 cm` · **Sačuvaj izmjene**.
**Ormar za hodnik** nije u demo podacima (2026-12-06).

## 0. Capture (after login; not recorded)

```bash
cd films/mjera-capture
npm install
npx playwright install chromium
# credentials: DEMO_EMAIL + DEMO_PASSWORD, or scrape the demo sheet
export DEMO_APP_URL="${DEMO_APP_URL:-https://demo-podaci-juzn.pages.cursorusercontent.com/}"
npm run capture
```

Writes `raw/mjera-flow.webm`, `raw/mjera-flow.mp4`, `raw/beats.json`,
`raw/after-save.png`. Restores **Širina** to `180 cm`. Copies the mp4 into
each film's `assets/capture/`.

Do not commit `raw/storage-state.json`.

## 1. Promo 1080×1920 · 23 s

```bash
cd films/mjera-promo
npx hyperframes lint
npx hyperframes snapshot --at 1,4.2,8,14,18.2,21.2
npx hyperframes render --quality delivery --resolution portrait --fps 30 --output renders/mjera-promo-1080x1920.mp4
```

Theme 050 Tailor's Fitting. New component: **delta-tape**.

## 2. Tutorial 1920×1080 · 42 s

```bash
cd films/mjera-tutorial
npx hyperframes lint
npx hyperframes snapshot --at 1.5,8,16.5,20,26,34,40
npx hyperframes render --quality delivery --resolution landscape --fps 30 --output renders/mjera-tutorial-1920x1080.mp4
```

Theme 009 Form-Field Macro. New component: **focus-pin**.

## Delivered files (2026-12-06)

| File | Duration | Size | Codec |
|---|---|---|---|
| `films/mjera-promo/renders/mjera-promo-1080x1920.mp4` | 23.00 s · 1080×1920 · 30 fps | 6.0 MB | h264 + aac |
| `films/mjera-tutorial/renders/mjera-tutorial-1920x1080.mp4` | 42.00 s · 1920×1080 · 30 fps | 3.9 MB | h264 + aac |
| `films/mjera-capture/raw/mjera-flow.mp4` | 23.48 s · 1440×1080 | 518 KB | h264 |
