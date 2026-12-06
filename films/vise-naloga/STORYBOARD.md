# Storyboard — Više naloga odjednom

Theme: 022 Pop-up Book · Format: 1920×1080 · Length: 64s · Sound: sfx

## Message & tone
- **Sentence:** I want to say "svi otvoreni nalozi su na jednoj listi" in a trustworthy-then-warm tone, so the viewer feels many jobs as one fan, not three papers.
- **Tone arc:** urgent → playful → trustworthy → bold → technical → warm
- accent: #0F6E56
- **Motif:** official logo stays in focus every shot; it grows on the close.

## Ledger

| # | start | dur | beat | tone | entrance | transition_out | ease | direction | palette | camera | components | new_component | sfx | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0:00 | 6.0 | hook | urgent | type-slam | whip-pan | expo.out | left | paper+ink | locked | loose-tickets | | tick | surprise: freeze on the pile · ref:01 |
| 2 | 0:06 | 5.5 | pain | playful | paper-slide | paper-fold | power2.in | right | paper+ink | drift | comic-hatch | | whoosh | surprise: three papers slap · ref:04 comic hatch once |
| 3 | 0:11.5 | 6.5 | open | trustworthy | mask-open | product-shape-mask | power3.out | center | paper+ink | push-in | nalog-table | | pop | book opens onto Nalozi table · ref:01 |
| 4 | 0:18 | 12.0 | proof | trustworthy | fan-spread | object-carry | power2.inOut | radial | paper+#0F6E56 | locked | nalog-card-fan | nalog-card-fan | whoosh | surprise: cards snap into a fan · new: six open cards hinge from the gutter · ref:02 |
| 5 | 0:30 | 7.0 | hitno | bold | scale-from-center | focal-iris | sine.inOut | down | #0F6E56+paper | macro | lupa+hitno | | tick | surprise: lupa on Hitno, Samo hitni culls to three |
| 6 | 0:37 | 7.0 | status | technical | chip-slide | type-carry | steps(6) | up | paper+ink | locked | status-chips | | pop | chip Spremno za montažu; 015 and 019 stay |
| 7 | 0:44 | 6.5 | seats | warm | panel-wipe | match-cut-shape | power4.out | left | paper+ink | locked | two-seats | | whoosh | surprise: šef table + majstor cards, same six |
| 8 | 0:50.5 | 6.5 | open-count | calm | list-rise | ink-bleed | power1.out | diagonal | paper+ink | slow-push | open-label | | tick | Otvoreni on the fan, demo seed, no conversion % |
| 9 | 0:57 | 7.0 | cta | warm | motif:logo-hold | end | expo.out | center | #0F6E56+paper | locked | logo | | reveal | surprise: logo grows sharp · motif: logo in focus, larger |

## The seven questions (answer before you build)
1. What do I want to say, and in what tone? Many open jobs live on Nalozi, in a trustworthy workshop tone.
2. Is anything repeating? Logo motif only. Transitions, eases, entrances unique or non-consecutive.
3. What does each transition *mean*? Whip = scattered jobs; fold = papers put into a book; shape mask = the list is the book; object carry = rows become cards; iris = look at Hitno; type carry = the status word is the filter; shape match = two seats, one list; ink = the open set commits.
4. Colour: accent leads only on Hitno and CTA. Paper leads the rest.
5. New component: **nalog-card-fan** (never made in this kit overlay).
6. Surprises: freeze pile, paper slap, fan snap, lupa cull, two-seat snap, logo grow.
7. Last film: none in `~/.motion-ledger.json` at storyboard time. Sibling films already used 050/052/053/024/012/099 — pick 022.

## Frames

### Frame 1 · Hook (0:00)
- key visual: walnut desk, loose workshop tickets with RN numbers overlapping
- moves first: tickets slide in from the left, type slams **PUNO POSLOVA**
- on-screen words: PUNO POSLOVA
- beat hook: freeze on the pile

### Frame 2 · Pain (0:06)
- key visual: one comic hatch panel, three paper scraps (not a product surface)
- moves first: papers slide from the right
- on-screen words: RAZBACANO

### Frame 3 · Open (0:11.5)
- key visual: pop-up book opens to the **Nalozi** table: Broj, Naslov, Kupac, Zadužen, Status. Stolarija Hadžić.
- moves first: pages mask-open from the gutter
- on-screen words: NALOZI

### Frame 4 · Proof / new component (0:18)
- key visual: **nalog card fan** — six open cards hinge up from the gutter (014 Izrada Hitno, 015 Spremno, 016 U pripremi, 017 Izmjera, 018 Zaprimljeno Hitno, 019 Spremno Hitno)
- new component: nalog-card-fan
- moves first: radial fan
- on-screen words: (none)

### Frame 5 · Hitno (0:30)
- key visual: lupa over **Hitno** on RN-26-014; **Samo hitni** keeps 014, 018, 019
- moves first: lupa scales from center
- on-screen words: HITNO

### Frame 6 · Status (0:37)
- key visual: mobile chips **Svi** → **Spremno za montažu**; cards 015 and 019 remain
- moves first: chips tick up
- on-screen words: SPREMNO

### Frame 7 · Two seats (0:44)
- key visual: web table + phone card list, same six open nalozi
- moves first: panels wipe left
- on-screen words: ISTA LISTA

### Frame 8 · Open (0:50.5)
- key visual: fan returns; label **Otvoreni** on the cards (demo seed, not a published KPI)
- moves first: cards rise
- on-screen words: OTVORENI

### Frame 9 · CTA (0:57)
- key visual: official logo large and sharp, line **SVE NA JEDNOM MJEŠTU**, radninalozi.ba
- moves first: logo hold (motif grows)
- on-screen words: SVE NA JEDNOM MJEŠTU
