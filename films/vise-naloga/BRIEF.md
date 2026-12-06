---
workflow: general-video
format: 1920x1080
duration: 60s
audio: sfx
loop: false
theme: "022"
language: bs
---

# Radni nalozi — Više naloga odjednom

**One message:** Svi otvoreni nalozi su na jednoj listi — Nalozi, ne tri papira.

**Audience & channel:** Workshop owners and field technicians (namještaj po mjeri / stolarija) in BA/HR/RS. Landscape 16:9 feature for site and social, ~60 s, SFX only, no voice-over.

**Truth source:** Live product + GitHub checkouts + furniture demo seed. Demo names are illustrative, not testimonials. Demo page `https://demo-podaci-juzn.pages.cursorusercontent.com/` did not load in this environment; UI rebuilt from product code.

- Public: `https://radninalozi.ba`
- Demo: `https://demo-podaci-juzn.pages.cursorusercontent.com/`
- Web: `nejra-coric/radninalozi_web` — `/app/orders` **Nalozi** table (`OrderList`: Broj, Naslov, Kupac, Zadužen, Izmjena, Status, Hitno)
- Mobile: `nejra-coric/radni_nalozi_mobile` — home is **Nalozi** card list (`OrderCard`), chips **Svi** + statuses, filter **Samo hitni**
- Product theme: `RADNI-NALOZI.md`

**Proof moment:** Six open demo nalozi from Stolarija Hadžić seed (RN-26-014…019) lift out of the **Nalozi** list and fan as cards. **Samo hitni** keeps 014 / 018 / 019. Status chip **Spremno za montažu** keeps 015 / 019. No bulk edit, no kanban, no calendar.

**New component:** **Nalog card fan** — open-nalog cards hinge up from a pop-up-book gutter into a hand of cards.

**Story beats (this film only)**

| Beat | Product truth | On-screen |
|---|---|---|
| Hook | Many jobs, no one list | loose papers |
| List | Web `/app/orders` table | Broj · Naslov · Kupac · Zadužen · Status |
| Fan | Mobile `OrderCard` list, imaginary fan | six open nalozi |
| Hitno | Filter checkbox **Hitno** / **Samo hitni** | three Hitno cards remain |
| Status | Status chip on mobile list | **Spremno za montažu** |
| Two seats | Same nalozi, web table + mobile cards | not FCM |

**Components**

| Component | Real or imaginary | Notes |
|---|---|---|
| Nalozi table | imaginary rebuild from real columns | not a screenshot |
| Order cards | imaginary rebuild of mobile `OrderCard` | project_name, status, Hitno, Zadužen |
| Nalog card fan | imaginary motion | same records, not a new product surface |
| Hitno / Samo hitni | real filter | no multi-select |
| Status chips | real | **Svi** + company statuses |
| Lupa | imaginary grammar | finds the real **Hitno** badge |
| Comic papers | imaginary pain | one hatch shot |
| Logo | real | official SVG only |

**Brand:** logo `public/brand/radninalozi_logo.svg` · accent `#0F6E56` · ink `#1A1C1E` / `#3F4944` · paper `#F7F6F3` · marketing `#F8F9FF` · Plus Jakarta Sans latin-ext · uppercase typed in the file

**Do / Don't**

- Do: UI strings as shipped. Film copy in Bosnian. Demo-scale RN-26-* as illustrative.
- Don't: bulk edit, kanban, calendar, predračuni, Stripe, FCM, CAD, quote→nalog.
- Don't: invent conversion % or published customer counts. Don't show Cijena.
- Don't: collide with RNV-16 stats film or RNV-12 mobile-app film — fan is this film's proof.

**Deliverables:** `films/vise-naloga/` composition + store masters (~60–70 s MP4, COPY, captions, GATES).

**Creative gate:** message-and-tone, nalog-card-fan, `python tools/variety_audit.py STORYBOARD.md --history ~/.motion-ledger.json`
