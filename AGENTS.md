# AGENTS.md — Radni nalozi film factory

This repository is the **motion film factory** for **Radni nalozi**, not the product app.

Keep the upstream saas-motion-kit (playbook, `creative/`, `components/`, `tools/`, theme gallery, examples) intact. Add or edit only overlay files for this product: this file, `RADNI-NALOZI.md`, `.cursor/`, `templates/radni-nalozi/`, and `films/`. Do not modify kit examples, tools, or kit docs unless a human explicitly asks.

Product checkouts sit beside this clone:

| Surface | Path | Role |
|---|---|---|
| Web | `/agent/repos/radninalozi_web` | Next.js workspace + public site (`https://radninalozi.ba`) |
| Mobile | `/agent/repos/radni_nalozi_mobile` | Flutter app; home is **Nalozi** |

Read those repos as **capture sources**. Do not change them unless a human asks.

Product theme (who, what a nalog is, do/don't): [`RADNI-NALOZI.md`](RADNI-NALOZI.md). Film brief template: [`templates/radni-nalozi/BRIEF.md`](templates/radni-nalozi/BRIEF.md). Finished work lives under [`films/<slug>/`](films/radni-nalozi/README.md).

## The one rule

**No two films should feel like the same film.** Do not repeat effects, transitions, or components (inside a film, or from recent films). Invent at least one new component per film. Decide the message and the tone before picking a single effect. Read `creative/README.md` before stage 4.

## Playbook: seven stages, seven human gates

```
1 Brief → 2 Components → 3 Theme → 4 Storyboard → 5 Build → 6 Sound → 7 Deliver
   ▲ gate     ▲ gate         ▲ gate      ▲ gate         ▲ gate      ▲ gate      ▲ gate
```

Follow `playbook/README.md` and the stage file when you reach that stage. **Human gates stay human.** Stop and wait. Do not skip, auto-approve, or collapse gates. Taste at the gates is what keeps the film from looking agent-made.

At stage 4 the creative pass is mandatory: message-and-tone sentence, ledger, `python tools/variety_audit.py STORYBOARD.md` (with `--history ~/.motion-ledger.json` when history exists), then fix repeats or mark deliberate `motif:`s.

## UI and truth

- **Clean-or-imaginary:** capture real UI when it is clean; otherwise design imaginary components in brand tokens. Rebuild in HTML from tokens, do not paste screenshots. See `components/`.
- **Never fake capabilities, customers, or numbers.** Demo-scale names from the product's own landing are illustrative, not testimonials. If a fact is missing, write `TODO` and leave it empty — do not invent.

## Language

- **Product UI** in the film matches the apps: Bosnian (`lang="bs"`), with Croatian/Serbian-adjacent labels as they appear in the product (Nalozi, Novi nalog, Zadužen, Status, Završeno). Do not translate UI into English.
- **Film copy** (titles, VO, social captions, CTA lines that are not UI) matches the **brief language**. Default brief language is Bosnian unless the brief says otherwise.

## How to start a film

**Claude Code**

```
/saas-motion-video  Make a 30 s silent landing loop for Radni nalozi — theme from pick_themes.py.
```

That loads [`.claude/skills/saas-motion-video/SKILL.md`](.claude/skills/saas-motion-video/SKILL.md). Then apply [`.cursor/skills/radni-nalozi-film/SKILL.md`](.cursor/skills/radni-nalozi-film/SKILL.md) (or read it if the Cursor skill is not on the Claude skill path).

**Cursor**

1. Apply [`.cursor/skills/saas-motion-video/SKILL.md`](.cursor/skills/saas-motion-video/SKILL.md) — same 7-stage producer loop as `/saas-motion-video`.
2. Always also apply [`.cursor/skills/radni-nalozi-film/SKILL.md`](.cursor/skills/radni-nalozi-film/SKILL.md) when the film is for this Project.
3. Obey [`.cursor/rules/radni-nalozi-motion.mdc`](.cursor/rules/radni-nalozi-motion.mdc) (always on).

HyperFrames skills must be installed (`npx skills add heygen-com/hyperframes`). If `/hyperframes` is missing, ask the human to install and restart.

Default formats (override only from the brief): 15–40 s silent loop for landing, 30–45 s feature film, 15 s social.

## Hard rules (every film)

- Official logos only. Never redraw the mark. Source: web `public/brand/radninalozi_logo.svg` or mobile `assets/brand/radninalozi_logo.svg`.
- Bundle `latin-ext` font subsets. Type uppercase yourself; do not rely on CSS `text-transform` (breaks Bosnian/Croatian/Serbian and Turkish i/İ).
- No progress bars, no gradient text, no pure #000/#fff, no bounce or elastic easing on UI.
- Fewer words. If the story needs reading, redesign the frame.
- Credit every reference by name and link (`REFERENCES.md`, `ref:<id>` in the ledger). Borrow grammar, never assets.
- Seek-safe and deterministic. Render at 4K, deliver with `tools/deliver.sh`. Loops: `tools/loop_check.py`.
