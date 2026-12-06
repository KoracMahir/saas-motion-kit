#!/usr/bin/env bash
# Mix warm SFX onto a silent 64s picture. Cues match films/comic-stil/index.html.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
IN="${1:-$ROOT/renders/comic-stil-silent.mp4}"
OUT="${2:-$ROOT/renders/comic-stil.mp4}"
SFX="$ROOT/sfx"

ffmpeg -y -i "$IN" \
  -f lavfi -t 64 -i anullsrc=r=48000:cl=mono \
  -i "$SFX/whoosh-soft.wav" \
  -i "$SFX/tick.wav" \
  -i "$SFX/pop.wav" \
  -i "$SFX/reveal.wav" \
  -i "$SFX/pop-hi.wav" \
  -i "$SFX/confirm.wav" \
  -i "$SFX/pop-lo.wav" \
  -filter_complex "
    [2:a]adelay=400|400,volume=0.85[w1];
    [3:a]adelay=1200|1200,volume=0.7[t1];
    [4:a]adelay=2050|2050,volume=0.85[p1];
    [4:a]adelay=7500|7500,volume=1.0[p2];
    [5:a]adelay=7850|7850,volume=0.95[r1];
    [3:a]adelay=14300|14300,volume=0.75[t2];
    [4:a]adelay=18900|18900,volume=1.0[p3];
    [6:a]adelay=23400|23400,volume=0.95[ph];
    [7:a]adelay=25350|25350,volume=0.9[c1];
    [2:a]adelay=31000|31000,volume=0.8[w2];
    [3:a]adelay=32100|32100,volume=0.75[t3];
    [4:a]adelay=34200|34200,volume=0.9[p4];
    [7:a]adelay=41300|41300,volume=0.95[c2];
    [5:a]adelay=49250|49250,volume=1.0[r2];
    [4:a]adelay=49700|49700,volume=0.9[p5];
    [3:a]adelay=56100|56100,volume=0.7[t4];
    [7:a]adelay=57000|57000,volume=0.95[c3];
    [1:a][w1][t1][p1][p2][r1][t2][p3][ph][c1][w2][t3][p4][c2][r2][p5][t4][c3]
    amix=inputs=18:duration=first:dropout_transition=2:normalize=0,
    loudnorm=I=-14:TP=-1.5:LRA=11[a]
  " \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 1 -shortest -movflags +faststart \
  "$OUT"

echo "wrote $OUT"
