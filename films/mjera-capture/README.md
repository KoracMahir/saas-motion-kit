# Capture — mjera flow

Playwright records the live Radni nalozi workspace **after login**. Credentials come from `DEMO_EMAIL` / `DEMO_PASSWORD` or from the demo sheet at `DEMO_APP_URL`.

```bash
cd films/mjera-capture
npm install
# optional: export DEMO_APP_URL DEMO_EMAIL DEMO_PASSWORD
npm run capture
```

**Preferred nalog:** `Ormar za hodnik` (not present in the 2026-12-06 demo).
**Fallback (used):** `Tri kuhinje za apartmane` · field **Širina** `180 cm` → `185 cm` · **Sačuvaj izmjene**.

The script restores `180 cm` after recording so it can re-run. Raw files: `raw/mjera-flow.webm`, `raw/mjera-flow.mp4`, `raw/beats.json`. Do not commit `raw/storage-state.json`.
