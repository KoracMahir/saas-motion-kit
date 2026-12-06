---
workflow: general-video        # product-launch-video when https://radninalozi.ba drives capture
format: 1920x1080              # landing 16:9 · social 1080x1080 / 1080x1350 / 1080x1920
duration: 30s                  # landing loop 15–40s · feature 30–45s · social 15s
audio: none                    # none (default landing/social) · music · sfx · voice
loop: true                     # true for landing / booth
theme: ""                      # fill after pick_themes.py — do not reuse last five
language: bs                   # film copy language; product UI stays bs regardless
---

# Radni nalozi — landing loop (starter)

Copy this file into `films/<slug>/BRIEF.md` and fill the TODOs. Do not invent facts.

**One message:** Radni nalog koji vide i majstor i šef.

**Audience & channel:** Small workshop and field firms in BA/HR/RS (stolarija, montaža, servis). Default: silent landing loop on [radninalozi.ba](https://radninalozi.ba). Sound off. Feature/social: TODO channel.

**Truth source:** Live site + sibling checkouts only.

- Public: `https://radninalozi.ba`
- Web app: `/agent/repos/radninalozi_web` (workspace `/app`, orders `/app/orders`)
- Mobile: `/agent/repos/radni_nalozi_mobile` (home is **Nalozi**)
- Product theme: `RADNI-NALOZI.md`
- Claims and numbers come only from here. Missing → `TODO`.

**Proof moment:** Office creates **Novi nalog**, sets **Zadužen**, field updates **Status** (company-defined; terminal **Završeno**). Same nalog, two seats — not three Viber groups.

**Story beats (pick one film; do not catalogue all features)**

| Beat | Product truth | On-screen (UI language as shipped) |
|---|---|---|
| Create | `orders.create` · **Novi nalog** | customer, optional assignee, urgent, due, template fields |
| Assign | **Zadužen** / dodijeli | member name; assigned-only workers see their list |
| Execute | status, notes, stavke, call, maps after tap | labels from the company's statuses, not English enums |
| Close | terminal **Završeno**; archive is separate | **Arhiviraj** is not the same as done |

**Components**

| Component | Real or imaginary | Notes |
|---|---|---|
| Nalog list (web `/app` or mobile home) | TODO after capture score | Cards: number, status, assignee, date; FAB/button **Novi nalog** |
| Nalog detail / receipt | TODO | Landing already uses an illustrative torn-ticket (RN-26-021, demo names — not testimonials) |
| Status + Zadužen controls | TODO | Web quick actions: Status, Zadužen, hitno, arhiviraj |
| Mobile Nalozi list | TODO | No bottom nav; overflow: statistika, skladište, štampaj listu, uređaji, odjava |
| Logo lockup | real | Official SVG only — web `public/brand/radninalozi_logo.svg` |

**Brand:** logo `public/brand/radninalozi_logo.svg` (do not redraw) · accent `#0F6E56` · ink `#1A1C1E` / workspace `#3F4944` · paper `#F7F6F3` · marketing bg `#F8F9FF` · fonts Plus Jakarta Sans (hero/mobile), Source Sans 3 + Fraunces (design system) with **latin-ext** locally

**Do / Don't**

- Do: UI strings as in the apps (bs). Film titles/VO/captions in **brief language** (`language` above).
- Do: clean-or-imaginary; demo-scale data clearly illustrative.
- Don't: fake capabilities, customers, or stats. Don't show Stripe, Firebase, PIN-as-login, or quote→nalog conversion.
- Don't: on-screen prices unless the brief names Super Admin–published rates. Catalog prices in code are **placeholders**.
- Don't: steal reference assets. Credit `REFERENCES.md` + `ref:<id>`.

**Deliverables:** `films/<slug>/` with `BRIEF.md`, `STORYBOARD.md`, `REFERENCES.md`, HyperFrames composition, 4K master then `tools/deliver.sh`. Landing: seamless loop (`tools/loop_check.py`). **TODO:** file names, deadline, extra sizes.

**Creative gate:** message-and-tone sentence, new component, `python tools/variety_audit.py STORYBOARD.md --history ~/.motion-ledger.json` before build.

## TODO (do not fill with guesses)

- **TODO:** theme id after `python tools/pick_themes.py --tone <tone> --audience "workshop owners, field technicians" --history ~/.motion-ledger.json`
- **TODO:** exact duration in the 15–40 / 30–45 / 15 windows
- **TODO:** music bed (licensed) or confirm silent
- **TODO:** real customer names/logos — none unless the human supplies permission
- **TODO:** published company count or case-study quote — none in product docs
- **TODO:** capture session for logged-in `/app` and a device build of the Flutter app
