---
workflow: general-video
format: 1920x1080
duration: 60s
audio: sfx
loop: false
theme: "089"
language: bs
---

# Radni nalozi — Comic stil (RNV-22)

**One message:** The workshop is a comic page: four inked panels (Novi nalog, Zadužen, Status, Montirano) zip into one splash, and the official mark lands in focus.

**Audience & channel:** Balkan workshop owners (namještaj po mjeri / stolarija). Landscape 16:9 promo, ~60 s, SFX only, no voice-over. Site / LinkedIn / booth.

**Truth source:** Live site + sibling checkouts only.

- Public: `https://radninalozi.ba`
- Demo: `https://demo-podaci-juzn.pages.cursorusercontent.com/`
- Demo capture stills: Project store `artifacts/radninalozi-demo/`
- Product theme: `RADNI-NALOZI.md`
- Claims and numbers come only from here. Missing → `TODO`.

**Proof moment:** Thick ink **gutters zip shut** (new component: **GutterZip Page**) and lock four real nalog beats onto one page. The last zip collapses the page into a splash panel whose centre is the official SVG, sharp, in focus.

**Story beats (this film only)**

| Beat | Product truth | On-screen |
|---|---|---|
| Hook | Jobs without one page feel like loose tickets | torn tickets · KOJI NALOG?! |
| Reveal | GutterZip slams a 2×2 comic page | KLAP! · Četiri panela. |
| Create | **Novi nalog** / **Otvori nalog** | ORD-00001 · Kuhinja po mjeri, Ferhadija · Zaprimljeno · KLIK! |
| Assign | **Zadužen** | isotropic cube pops into Emir Kovačević |
| Execute | company-defined **Status**; Hitno is a label | lupa finds Izmjera + Hitno on ORD-00002 |
| Close | terminal **Montirano**; archive is separate | ORD-00006 Plakar u hodniku · stamp |
| Splash | official mark | BAM! · NALOZI · logo in focus |
| CTA | shipped landing line | Radni nalog koji vide i majstor i šef. · radninalozi.ba |

**Components**

| Component | Real or imaginary | Notes |
|---|---|---|
| GutterZip Page (NEW) | imaginary | Comic gutters as physical zipper bars. They zip panel-to-panel and finally into a splash. Not a reskin of theme 089’s three-panel proof, and not the one-beat POP of RNV-21. |
| Torn tickets | imaginary | Pain of jobs not on one nalog. Demo numbers only, labeled by being the same illustrative rows as the furniture demo. |
| Novi nalog form | real, simplified | Labels as shipped: Naslov, Kupac, Status, Zadužen, **Otvori nalog**. |
| Zadužen chip | real | Emir Kovačević on ORD-00001 (demo, illustrative). |
| Status chips | real | Furniture template: Zaprimljeno `#175CD3`, Izmjera `#DC6803`, Montirano `#0F6E56`. Hitno `#B42318` is a label, not a status. |
| Lupa | imaginary grammar | Finds **Status** / Hitno. Not a chart metric (that is RNV-20). |
| Iso cube | imaginary grammar | One isotropic cube docks as Zadužen. Series 3D grammar, not this film’s unique component. |
| Logo lockup | real | Official SVG only. Readable the whole film; **in focus as the splash** at the end. Never redrawn, never blurred, never cropped off. |

**Brand:** logo `assets/brand/radninalozi_logo.svg` (copied from product, not redrawn) · accent `#0F6E56` · ink `#1A1C1E` / workspace `#3F4944` · paper `#F7F6F3` · marketing `#F8F9FF` · amber captions `#C4A35A` · Plus Jakarta Sans + Source Sans 3 with **latin-ext** locally

**Do / Don't**

- Do: UI strings as in the apps (bs). Film titles/captions in Bosnian.
- Do: demo-scale data clearly illustrative (furniture demo rows).
- Don't: fake capabilities, customers, or stats. Don't show Stripe, Firebase, PIN-as-login, quote→nalog, predračuni, FCM push, calendar app, CAD editor, or published prices.
- Don't: Arhiviraj as “done”. Terminal status is **Montirano**.
- Don't: steal reference assets. Don't use CSS `text-transform`. Don't bounce/elastic UI. Don't use pure `#000` / `#fff`.

**Deliverables:** `films/comic-stil/` composition + store copies of the 1920×1080 MP4, COPY, captions, storyboard, RENDER.md.

**Creative gate:** message-and-tone sentence, GutterZip Page, `python3 tools/variety_audit.py STORYBOARD.md --history ~/.motion-ledger.json` before build.

**Theme:** 089 Pop-Art Ben-Day (ASSUMPTION: picker top for playful + comic; reserved for this dedicated comic film). Shortlist also 074 Felt Puppet and 062 Mascot Agent — both character-led, wrong for a panel-and-gutter film.

**Duration:** 64 s (BRIEF `duration: 60s`; acceptable 60–70 s).

**Sound:** SFX only via `tools/warm_sfx.py`. No VO.
