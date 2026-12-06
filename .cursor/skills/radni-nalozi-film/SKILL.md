---
name: radni-nalozi-film
description: Always apply when making a promo, launch, landing loop, feature, booth, or social film for Radni nalozi (work-order product: web + mobile). Product brief, capture-only on sibling apps, default formats, variety audit, credit references.
---

# radni-nalozi-film

Always apply this skill when making a film for this Project. Pair it with `.cursor/skills/saas-motion-video/SKILL.md` (Claude Code: `/saas-motion-video`). Read `RADNI-NALOZI.md` and `AGENTS.md` first.

This repo is the film factory. The product apps are capture sources only.

## Product brief

**Radni nalozi** (also **Nalozi**, site [radninalozi.ba](https://radninalozi.ba)) is a multi-tenant SaaS for field and workshop **work orders**. Owner: CodeLoop. UI language: Bosnian (`lang="bs"`), with labels as shipped in the apps.

**Who uses it**

| Persona | What they do |
|---|---|
| Company administrator (šef) | Activates subscription, picks an industry template, configures fields/statuses/roles, creates and assigns naloge, watches status and stock |
| Field / workshop employee (majstor, serviser, ekipa) | Opens **Nalozi**, sees assigned work, updates status, calls the customer, navigates to the site |
| Assigned-only worker | Sees only naloge assigned to them (`orders.view_assigned`) |
| Public visitor | Landing, pricing, registration request — not the workspace |

**What a nalog is**

A **radni nalog** is one job: who is **zadužen**, which **status**, customer, due date, dynamic fields, notes, line items, and (when inventory is in play) what was taken off stock. The product line is: *Radni nalog koji vide i majstor i šef* — assignee, status, and stock on the nalog, not in three Viber groups.

Statuses are **company-defined** (templates seed labels such as Novo, U toku, Na terenu, Završeno). Do not hardcode English status enums. Closing a job is typically moving to a terminal status (**Završeno**); **Arhiviraj** hides it without deleting data.

**Typical flows to film (show, don't catalogue)**

1. **Create** — **Novi nalog** (permission `orders.create`): customer, optional assignee, urgent, due date, template fields.
2. **Assign** — **Zadužen** / dodijeli a member; workers may be assigned-only.
3. **Execute** — status changes, notes, stavke, phone (`tel:`), **Otvori navigaciju** after an explicit tap; mobile home is always the Nalozi list (no bottom nav, no dashboard home).
4. **Close** — terminal status **Završeno**; archive is separate (**Arhiviraj** / **Vrati nalog**).

Other shipped surfaces you may show when the brief is about them: kupci, zaposlenici i dozvole, proizvodi i skladište, statistika, predlošci po djelatnosti, predračuni. Do not film quote → work-order conversion (out of scope in product docs). Do not film Stripe, Firebase, or PIN-as-login (PIN is local unlock only).

## Capture sources — do not edit the apps

| Surface | Checkout | Capture |
|---|---|---|
| Web | `/agent/repos/radninalozi_web` | Public `https://radninalozi.ba`; logged-in `/app` when the human provides a session |
| Mobile | `/agent/repos/radni_nalozi_mobile` | Device/simulator, or rebuild imaginary UI from real labels |

Read product READMEs, `docs/PRODUCT_SPEC.md`, mobile `docs/ORDER_SCREENS.md`, and live UI. **Do not change those repos unless a human asks.** Score each component clean-or-imaginary (`components/`). Rebuild from tokens, never paste screenshots.

## Default formats

Override only when the brief says so:

| Film | Length | Sound | Typical frame |
|---|---|---|---|
| Landing / hero loop | 15–40 s | Silent | 16:9 or 21:9 |
| Feature | 30–45 s | Music or SFX; VO only if the brief asks | 16:9 or 1:1 |
| Social | 15 s | Silent autoplay | 1:1 or 4:5 or 9:16 |

Start every Radni nalozi brief from [`templates/radni-nalozi/BRIEF.md`](../../../templates/radni-nalozi/BRIEF.md). Put the film in `films/<slug>/` — see [`films/radni-nalozi/README.md`](../../../films/radni-nalozi/README.md).

## Creative pass (required)

No two films feel the same. Invent one new component per film (`creative/component-forge.md`).

1. Write the Message & tone sentence and the ledger (`templates/STORYBOARD.md`).
2. Run `python tools/variety_audit.py STORYBOARD.md --history ~/.motion-ledger.json`.
3. Fix warnings or mark `motif:`. Do not build until the audit is clean (or every leftover warning is explained at the gate).
4. After delivery: `--append "<slug>" --theme <NNN>`.

Human gates stay human. Stop at every playbook gate.

## Truth, language, brand

- Never invent capabilities, customers, or numbers. Missing fact → `TODO`, not a guess. Landing demo rows (e.g. RN-26-021) are illustrative, not testimonials.
- Product UI strings stay as in the apps (Bosnian / Croatian / Serbian labels). Film copy (titles, VO, captions) matches the **brief language**.
- Tokens to prefer: accent `#0F6E56`, ink `#1A1C1E` / workspace `#3F4944`, paper `#F7F6F3`, marketing bg `#F8F9FF`. Fonts: Plus Jakarta Sans (hero/mobile), Source Sans 3 + Fraunces (design system). Bundle `latin-ext`. Official logo only: `public/brand/radninalozi_logo.svg` (web) or `assets/brand/radninalozi_logo.svg` (mobile). Never redraw it.
- Generated people are actors, never customers (`creative/human-layer.md`).

## References

Credit every reference by name and link in `REFERENCES.md`; mark `ref:<id>` on borrowed shots. Borrow rhythm, structure, transition *types*, camera ideas. **Never take assets:** footage, frames, music, characters, logos, copy. Breakdowns go to git-ignored `.references/`. See `creative/references.md`.
