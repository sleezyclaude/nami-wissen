# Nami: Charakter und Identity Lock
Volltexte: `quellen/studio/IDENTITY_LOCK.md`, `quellen/charakter/NAMI_CHARACTER.md`, `NAMI_V2.md`. Rig-Code: `code/studio-lib/dog.ts`.

## Wer sie ist
- Shiba Inu, **weiblich** (immer „sie/ihr“, auch im Cover: „SIE drängelt“, nicht „ER“). Host des Kanals, erzählt jede Folge selbst, kommt immer wieder ins Bild, ist das USP (Mimik, Emotion).
- Farben: Fell #f59a45, Creme #fff4e2, pinke Blume am Ohr, türkises Halstuch #1fb0a0.

## Seitenansicht (Standard seit 22.12.2026, von Maurice abgenommen)
- Auslöser: „komische Augen“ von der Seite; reines Profil war „nicht süß und nicht wie ein Shiba“; danach „der Hintern darf nicht so weit rausragen und die Pfoten sehen aus wie ein Pferd“. Ergebnis: „das ist super, speicher die neuen Ansichten für die Zukunft“.
- Kopf = Gesicht der Frontansicht, leicht zur Seite gedreht: beide großen runden Augen, kurze Schnauze, kleine Nase, breite helle Backen. Kein reines Profil mit spitzer Schnauze.
- Erschrocken: Weiß rundum, aber braune Augen mit Glanz, keine Punkte.
- Kompakter Körper, Po bündig mit den Hinterbeinen, dicke Ringelrute auf dem Rücken, kurze runde Plüschbeine ohne Knick, runde Pfötchen.
- Leine immer hinter Nami, nie über Gesicht oder Rücken. Auch Cover nur noch mit dieser Ansicht.
- Quelle: `studio/lib/dog.ts`, Bilder `studio/identity/seitenansicht/`, Details `studio/IDENTITY_LOCK.md` Abschnitt 1b. Alte Folgen nicht ungefragt ändern.

## Design-Regeln (nie ändern, nur Animation verbessern – Master-Direktive 13.12.)
- Look v3 (30.11.): **keine Haare/Haarbüschel auf dem Kopf**, kein Strich übers Ohr. Knick-Ohr rechts, spitzes Ohr links mit Rosa, große Augen mit Brauen (Maro), Nami-Tilt, darf Zunge leicht raushängen (`tongueOut`).
- **Kopf nie vom Körper getrennt** (13.12., Halsstück hinter dem Körper in dog.ts). Halstuch ist kein Ersatz.
- **Nie `flip` bei Front-/Sitz-/Liegeposen** – sonst springt die Blume auf die andere Seite (Front: Blume links im Bild). Kamera spiegeln stattdessen. `flip` nur für laufende Profile.
- Ohren immer klar sichtbar. dog.ts `ear`: POSITIV = flach/zurück, NEGATIV = aufgestellt (traurig ≈ +0,5, wach ≈ −0,3).
- Erhobene Pfote nie als Kreis: echte Pfote mit Zehen und Ballen (`raisedPaw`).
- Nami auf Thumbnails/Doodles immer aus dog.ts, **nie per KI-Bildgenerator**.
- Vor jeder Folge: `bash studio/identity/identity_check.sh` = OK (inkl. 650-Fälle-Rig-Test, CONT_check).

## Augen/Ausdrücke
- 12 Emotionen über `ACT_at(t, track)` (acting.ts). expr „happy“ allein hat geschlossene ^^-Augen; wach = eyeExpr „sniff“, in die Kamera = „innocent“, frech = „sneaky“. Bei 108 px (Thumbnail) nur Freude/Staunen/Schreck/Angst/Traurig lesbar.
- Feuchte Augen: klarer Wasserfilm von unten + glänzende Wasserlinie + hellblauer Rand, nicht grau.

## Posen/Regler (dog.ts)
- `down` 0..1 = Stehen/Gehen → Liegen als EINE Bewegung (keine Pose-Sprünge). `bow`/`hstretch` (Strecken), `graze` (Fressen/Schnüffeln), `gallop()`/„run“, „sneak“ mit dist, `point`, `rear`/`paddle` (Hochspringen), Anker `ANCH` (nose, head, collar, Füße, paw), `A.head/A.face`.
- Pose „sit“/„stand“ sind Frontansicht; Profil nur über „walk“ mit settle 1.
- Deko auf Nami (Krone, Leine) immer an ihren Ankern ausrichten, nie schätzen. Leine am Anker „collar“.
- **Pfoten zählen (23.12.2026, Maurice zu F36: „die pfoten beim liegen sind zu viele“):** Nie zusätzliche Pfoten über eine Pose legen, die schon welche hat. Es dürfen höchstens vier zu sehen sein, bei jeder Pose am Standbild nachzählen.
- **Schlafen:** auf der Seite = `sideSleep`, auf dem Rücken mit Bauch nach oben = `backSleep` (F36 source/sleep.ts), Bett von oben mit Frauchen und Herrchen = `bed`.
