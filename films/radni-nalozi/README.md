# films/ — Radni nalozi

Each film is a HyperFrames project in **`films/<slug>/`**, not inside this folder.

`films/radni-nalozi/` is only the index for this product overlay. Kit examples stay in `examples/` (Acme, six-films, human-layer) and must not be edited for Radni nalozi work.

## Layout

```
films/
  radni-nalozi/
    README.md          ← this file
  landing-loop/        ← example slug: 15–40s silent hero
    BRIEF.md
    STORYBOARD.md
    REFERENCES.md
    index.html         ← HyperFrames composition
    …
  nalog-feature/       ← example slug: 30–45s feature
  social-15s/          ← example slug: 15s social
```

Slug: lowercase kebab-case, one film per folder, one message per film. Copy [`templates/radni-nalozi/BRIEF.md`](../../templates/radni-nalozi/BRIEF.md) to `films/<slug>/BRIEF.md`, then storyboard from `templates/STORYBOARD.md` and credits from `templates/REFERENCES.md`.

## Defaults

| Slug pattern | Format | Notes |
|---|---|---|
| `landing-*` | 15–40 s silent loop | Site hero / booth |
| `feature-*` | 30–45 s | One flow: create, assign, execute, or close — not all four as a catalogue |
| `social-*` | 15 s silent | 1:1, 4:5, or 9:16 from the brief |

Process: `AGENTS.md` → `/saas-motion-video` or `.cursor/skills/saas-motion-video` + `.cursor/skills/radni-nalozi-film`. Scaffold with `npx hyperframes init "<slug>"` **inside `films/`**. Creative pass + `python tools/variety_audit.py STORYBOARD.md` before build. Render 4K, deliver with `tools/deliver.sh`; loops also `tools/loop_check.py`.

## Do not put here

- Product app source (sibling repos)
- Stolen reference videos or frames (`.references/` is git-ignored at repo root)
- Real customer data
- Kit example rebuilds under a Radni nalozi name
