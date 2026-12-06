# Gates — comic-stil (RNV-22)

No human is available on this fleet. Each gate is recorded as `ASSUMPTION:` and still produces the artifact.

## 1 · Process-in-one-picture
- **Human?** no
- **ASSUMPTION:** The one message is: the workshop is a comic page that zips into the official mark. Preview: `process-in-one-picture.png`.
- **Artifact:** `process-in-one-picture.png`

## 2 · Component inventory
- **Human?** no
- **ASSUMPTION:** GutterZip Page is imaginary (new). Novi nalog form, Zadužen, Status chips, Montirano are real, simplified from the furniture demo (`05-orders.png`, `07-detail-plakar.png`, `18-novi-nalog.png`). Logo is the official SVG. Lupa and one isotropic cube are series grammar, not the unique component. Torn tickets are imaginary pain, using demo-scale numbers only.
- **Artifact:** inventory in `BRIEF.md` · scored from demo stills in the Project store (read-only).

## 3 · Theme
- **Human?** no
- **ASSUMPTION:** Theme **089 Pop-Art Ben-Day**. Picker top for playful + comic + booth. 074 Felt Puppet and 062 Mascot Agent were the next two; both are character-led and would steal focus from panels and the mark. 089 was reserved for this dedicated comic film (RNV-21 used it only as one POP beat).
- **Command:** `python3 tools/pick_themes.py --tone playful --audience "workshop owners, field technicians, comic, booth, pop-art, panels, furniture" --history ~/.motion-ledger.json`
- **Artifact:** `theme-still.png` (proof-moment still in brand)

## 4 · Storyboard
- **Human?** no
- **ASSUMPTION:** Ledger in `STORYBOARD.md` is the approved beat sheet. Variety audit must be clean before build.
- **Artifact:** `STORYBOARD.md` · `REFERENCES.md` · sketch = process-in-one-picture + theme-still

## 5 · Build
- **Human?** no
- **ASSUMPTION:** Seek-safe HTML + GSAP composition in `films/comic-stil/index.html` is the film. HyperFrames CLI renders landscape 1920×1080.
- **Artifact:** composition + snapshots at 2, 9, 18, 26, 35, 44, 52, 62 s

## 6 · Sound
- **Human?** no
- **ASSUMPTION:** SFX only from `python3 tools/warm_sfx.py`. No VO, no licensed music. Mix via ffmpeg adelay.
- **Artifact:** `sfx/*.wav` · mix in the delivered MP4

## 7 · Deliver
- **Human?** no
- **ASSUMPTION:** Master is 1920×1080 H.264, 64.000 s (ffprobe), SFX AAC, copied to the store path.
- **Artifact:** `comic-stil.mp4` · `COPY.md` · `captions.vtt` · `RENDER.md`
- **Passed:** ffprobe duration 64.000 s, 1920×1080, 30 fps, 1920 frames, AAC 48 kHz mono.
