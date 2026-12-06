#!/usr/bin/env python3
"""Lay warm_sfx hits onto a 64 s bed and mix with the silent picture."""
import os
import numpy as np
import soundfile as sf

SR = 48000
DUR = 64.0
HERE = os.path.dirname(os.path.abspath(__file__))
SFX = os.path.join(HERE, "sfx")
OUT_WAV = os.path.join(SFX, "bed-64s.wav")

EVENTS = [
    (0.35, "tick", 0.9),
    (1.15, "whoosh-soft", 0.7),
    (5.85, "whoosh-soft", 0.85),
    (6.4, "tick", 0.8),
    (6.7, "tick", 0.55),
    (11.6, "pop", 0.95),
    (18.2, "whoosh-soft", 0.9),
    (18.7, "pop", 0.8),
    (19.0, "pop", 0.7),
    (19.35, "pop", 0.7),
    (19.7, "pop", 0.7),
    (20.05, "pop", 0.65),
    (20.4, "pop", 0.65),
    (30.3, "tick", 0.85),
    (31.8, "confirm", 1.0),
    (37.4, "pop", 0.8),
    (38.3, "tick", 0.7),
    (44.1, "whoosh-soft", 0.85),
    (50.6, "tick", 0.75),
    (56.9, "reveal", 1.0),
]


def load(name):
    path = os.path.join(SFX, f"{name}.wav")
    audio, sr = sf.read(path)
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    if sr != SR:
        raise SystemExit(f"{name} is {sr} Hz, expected {SR}")
    return audio.astype(np.float32)


def main():
    sounds = {n: load(n) for n in {e[1] for e in EVENTS}}
    bed = np.zeros(int(SR * DUR), dtype=np.float32)
    for t, name, gain in EVENTS:
        s = sounds[name] * gain
        i = int(t * SR)
        j = min(len(bed), i + len(s))
        bed[i:j] += s[: j - i]
    peak = np.max(np.abs(bed)) + 1e-9
    bed *= 0.55 / peak
    os.makedirs(SFX, exist_ok=True)
    sf.write(OUT_WAV, bed, SR)
    print("wrote", OUT_WAV, f"{DUR:.3f}s")


if __name__ == "__main__":
    main()
