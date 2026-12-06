# Radni nalozi — product theme for film agents

Short orientation so a film does not invent the product. Details and process live in `AGENTS.md`, `.cursor/skills/radni-nalozi-film/SKILL.md`, and `templates/radni-nalozi/BRIEF.md`.

## What it is

**Radni nalozi** (product name **Nalozi**, site [radninalozi.ba](https://radninalozi.ba)) is a multi-tenant SaaS for **work orders** — field, workshop, and office on the same nalog.

Landing line (shipped): *Radni nalog koji vide i majstor i šef.* Supporting line: who is **zadužen**, which **status**, and what was taken off stock — on the nalog, not in three Viber groups.

It is **not** a door-manufacturing-only app. Industry templates include namještaj/stolarija, montaža, servisi i održavanje, vrata i prozori, auto servis, građevina, and a generic nalog. Each company gets an editable copy of the template.

Owner: CodeLoop. Public registration is request → bank transfer → manual activation. No Stripe in the shipped product.

## Surfaces

| Surface | Where | What to film |
|---|---|---|
| Public web | `https://radninalozi.ba` · checkout `/agent/repos/radninalozi_web` | Hero, how-it-works, industries, pricing (**placeholder until Super Admin publishes**), registration |
| Company workspace | `/app` (home **Nalozi**, also `/app/orders`) | Create, list, detail, assign, status, kupci, skladište, statistika, tim |
| Super Admin | `/admin` | Platform ops — usually **not** a customer-facing film |
| Mobile | `/agent/repos/radni_nalozi_mobile` · Flutter | Opens on **Nalozi**. No bottom nav, no home dashboard. FAB **Novi nalog** when permitted. PIN is local unlock, not login |

UI language: Bosnian (`<html lang="bs">`). Keep product strings as shipped.

## A nalog (work order)

One job record: number, title, customer, **Zadužen**, **Status** (company-defined), urgency, due date, dynamic fields, napomene, stavke, historija. Mobile/web actions (permission-gated): uredi, podijeli PDF, štampaj, promijeni status, dodijeli, hitno, arhiviraj.

Typical story beats: **create** (Novi nalog) → **assign** (Zadužen) → **execute** (status / teren / stock) → **close** (terminal **Završeno**; archive is separate).

## Brand (from the apps, not invented)

- Accent `#0F6E56` · hover `#0B5844` · ink `#1A1C1E` (marketing) / `#3F4944` (workspace) · paper `#F7F6F3` · marketing page `#F8F9FF`
- Fonts: Plus Jakarta Sans (hero + mobile), Source Sans 3 + Fraunces (design-system doc)
- Logo: official SVG/PNG only (`public/brand/radninalozi_logo.svg` on web; `assets/brand/radninalozi_logo.svg` on mobile)
- Tone: calm industrial-professional. Not purple glow, not glassmorphism hero collages, not fake dashboards as marketing art

## Do

- Capture or rebuild real UI; imaginary UI must still be a truthful simplification
- Use demo-scale data the way the landing already does, and treat it as illustrative
- Match UI labels to the apps; match titles/VO/captions to the brief language
- One message per film; invent one new motion component per film

## Don't

- Don't invent capabilities, customers, logos, or statistics
- Don't show quote → nalog conversion (product: out of scope)
- Don't show card payments, Firebase, or PIN sent to the server
- Don't present generated people as real customers
- Don't steal reference footage, music, characters, or copy
- Don't put real prices on screen unless Super Admin–published rates are the truth source — product pricing is otherwise **placeholder**
- Don't change the product repos unless asked

## TODO (facts not to invent)

- **TODO:** published customer count, case studies, or named real firms (landing names are demo)
- **TODO:** approved public price list as on-screen truth (catalog numbers exist in code; treat as placeholder until the brief names a published source)
- **TODO:** licensed hero still/video if the film needs workshop photography beyond the product's own `public/hero.jpg`
