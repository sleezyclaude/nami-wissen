# Nami v2: lebendiger Look (Entwurf vom 28.11.2026, wartet auf Freigabe)

Alles aus NAMI_CHARACTER.md bleibt (Farben, Blume, Halstuch). Neu:

## Erkennungszeichen
- **Tolle**: eine dicke Fell-Locke mit cremefarbener Spitze auf dem Kopf, wippt bei jeder Bewegung nach (`bounce`).
- **Knick-Ohr**: ihr rechtes Ohr (vom Zuschauer aus rechts) hat eine umgeklappte Spitze; bei Schreck/Schrei kurz hoch (`fold: 1`).
- **Augen**: größer, honigbraune Iris, Pupille, drei Glanzpunkte, kleine Wimpern außen.
- **Maro-Brauen**: spielen jetzt mit (hoch/runter/schräg, `brow`, `browTilt`), wichtigstes Schauspiel-Werkzeug.
- Kopf größer (1,24), Körper runder und kürzer (Chibi-Proportionen).

## Neue Ausdrücke (`expr`)
talk (mit `mouth` 0–1 für Lippensync), blep, grin (mit Zähnchen), smug, scream (Shiba-Schrei), wow (Funkel-Augen), think, huh (eine Braue hoch).

## Neue Bewegungs-Parameter (DogOpts)
`paw` (rechte Vorderpfote heben, zeigt Zehenballen: Erklär-/Wink-Geste), `tilt` (jetzt auch frontal: Nami-Tilt), `sq` (Squash & Stretch um die Pfoten), `bounce` (Tolle), `flap` (Halstuch-Zipfel), `fold` (Knick-Ohr), `lookY`.

## Markenzeichen beim Spielen
- Auftritt: springt von unten ins Bild (Stretch), landet mit Squash.
- Erklären: Pfote hoch + Mund-Sync.
- Nami-Tilt mit „Hä?“-Gesicht, wenn ein Fakt unglaublich ist.
- Ende: Pfote winkt, Rute wedelt schnell.

## Dateien
- code/dog.ts = neue Zeichnung (API-kompatibel mit mochi-project, ersetzt dort src/videos/mochi/dog.ts nach Freigabe)
- code/h.ts + sheet.cjs = Charakterblatt ohne Remotion (esbuild + Playwright), code/anim.ts + anim.cjs + sfx.py = Animationstest
- Build: `npx esbuild harness/h.ts --bundle --format=iife --outfile=harness/h.js` (harness/ neben src/)
- Seitenansicht: Ohren/Tolle wirken noch etwas unruhig, ggf. nachbessern.
