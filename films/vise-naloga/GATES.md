# GATES — Više naloga odjednom

No human was available on this fleet. Every gate is `ASSUMPTION:` and still produced an artifact.

## 1 · Process-in-one-picture
- **Artifact:** `process-in-one-picture.png`
- **Human?** no
- **ASSUMPTION:** One picture of the film: loose tickets → comic papers → Nalozi table → card fan → Samo hitni → Spremno chip → two seats → Otvoreni → logo. Message: *Svi otvoreni nalozi su na jednoj listi.*

## 2 · Component
- **Artifact:** inventory in `BRIEF.md`; UI rebuilt from tokens, not screenshots
- **Human?** no
- **ASSUMPTION:** Demo URL did not load. Rebuild from `order-list.tsx` (web table), mobile `OrderCard` / `OrdersListScreen` (cards, **Svi**, **Samo hitni**), furniture seed RN-26-014…019. Do not show bulk edit, kanban, calendar, or an archived-orders tab.

## 3 · Theme
- **Artifact:** `theme-still.png`
- **Command:** `python3 tools/pick_themes.py --tone trustworthy --audience "workshop owners, field technicians, furniture workshops" --history ~/.motion-ledger.json`
- **Shortlist:** 053 Editorial Data, 033 ASCII/Dither, 056 Workflow Canvas, 024 Glass Loupe, 050 Tailor's Fitting
- **Human?** no
- **ASSUMPTION:** Skip 053/024/050 (already used by sibling fleet films). Pick **022 Pop-up Book** — unused, paper V-fold maps to a card fan of open nalozi. Adapt coral pull-tab as **Samo hitni**, not a rollback.

## 4 · Storyboard
- **Artifact:** `STORYBOARD.md` + this gate
- **Command:** `python3 tools/variety_audit.py STORYBOARD.md --history ~/.motion-ledger.json`
- **Human?** no
- **ASSUMPTION:** Audit must be clean before build. Logo-in-focus is a motif. Comic hatch is one surprise, not the whole film.

## 5 · Build
- **Artifact:** `films/vise-naloga/index.html` (seek-safe GSAP, HyperFrames `data-*`)
- **Human?** no
- **ASSUMPTION:** HyperFrames CLI is present; if render is blocked, Playwright/ffmpeg equivalent is valid per worker brief. Composition duration 64 s.

## 6 · Sound
- **Artifact:** SFX bed from `python3 tools/warm_sfx.py` plus a mixed 64 s bed
- **Human?** no
- **ASSUMPTION:** SFX only, no VO, no licensed music. Silent is wrong for this series.

## 7 · Deliver
- **Artifact:** MP4 + COPY.md + captions.vtt + index.html + RENDER.md in both store paths
- **Human?** no
- **ASSUMPTION:** ffprobe reports **64.000 s**, 1920×1080 H.264 + AAC. Official logo never blurred. Copied to `/cursor/stores/self/media/films/vise-naloga/` and `/cursor/stores/bc-354a7d96-6115-47ab-bd59-ed96bbe5d246/media/films/vise-naloga/`.
