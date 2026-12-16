#!/usr/bin/env bash
# Prueft, ob Namis DESIGN unveraendert ist. Aufruf: bash identity_check.sh [pfad/zu/dog.ts]  (Standard: studio/lib/dog.ts)
# Rendert das Referenzblatt mit dem angegebenen dog.ts und vergleicht Pixel mit reference.png (gerendert aus der gesperrten v1 vom 13.12.2026).
set -e; H="$(cd "$(dirname "$0")" && pwd)"; DOG="${1:-$H/../lib/dog.ts}"; W=/tmp/idchk; rm -rf $W; mkdir -p $W/lib $W/identity
cp "$DOG" $W/lib/dog.ts; cp "$(dirname "$DOG")/toon.ts" $W/lib/toon.ts 2>/dev/null || cp $H/../lib/toon.ts $W/lib/toon.ts; cp $H/sheet.ts $W/identity/
NODE_PATH=~/tools/node_modules ~/tools/node_modules/.bin/esbuild $W/identity/sheet.ts --bundle --format=iife --outfile=$W/sheet.js --log-level=warning
node $H/still.cjs $W/sheet.js $W/now.png 1
python3 - "$H/reference.png" "$W/now.png" "$H" <<'PY'
import sys, numpy as np; from PIL import Image
a=np.asarray(Image.open(sys.argv[1]).convert('RGB'),np.int16); b=np.asarray(Image.open(sys.argv[2]).convert('RGB'),np.int16)
d=np.abs(a-b).max(-1); bad=(d>24).mean()*100
print(f"Abweichende Pixel: {bad:.3f} %  (max Diff {d.max()})")
if bad>0.05:
  Image.fromarray(np.where(d[...,None]>24,np.array([255,0,0],np.uint8),(b//2+120).clip(0,255).astype(np.uint8))).save(sys.argv[3]+'/last_diff.png')
  print("FEHLER: Namis Design hat sich veraendert -> last_diff.png ansehen und zuruecknehmen."); sys.exit(1)
print("OK: Namis Design ist unveraendert (Identity Lock bestanden).")
PY
RC=$?; [ $RC -ne 0 ] && exit $RC
# HEAD-TO-BODY CONTINUITY CHECK (Pflicht seit 13.12.): 650 Posen/Emotionen/Neigungen, mit und ohne Halstuch
D=$(dirname "$0")/continuity; bash $D/build.sh && node $D/cont.cjs $D/cont.js /tmp/cont.png 1 && python3 $D/check.py /tmp/cont.png || { echo "FEHLER: Kopf nicht durchgehend mit dem Koerper verbunden -> /tmp/cont_check.jpg (rote Kaesten)"; exit 1; }
echo "OK: Kopf-Hals-Koerper durchgehend verbunden."
