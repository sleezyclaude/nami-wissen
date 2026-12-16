# Review-Protokoll (Real Video Review)

Jede Fassung wird in zwei getrennten Teilen geprüft. Messwerte ersetzen nie das Hinsehen, und Hinsehen ersetzt nie die Messung.

## Teil 1: Automatische Messwerte (Maschine)
1. `python3 studio/qa/studio_qa.py video.mp4 /tmp/qa_XX` → report.md (22 Prüfungen)
2. `bash studio/identity/identity_check.sh` → muss OK sein
3. `bash skills/claude-video-vision/scripts/watch.sh video.mp4 /tmp/vv_XX` → Lautheit, Schnitte, Freeze
Ins Protokoll: bestanden/gesamt und jede rote Zeile mit Wert.

## Teil 2: Visuelles Urteil (Auge, ganzes Video)
Ansehen: Kontaktbogen alle 0,5 s **und** jede Einstellung einzeln in voller Größe (shots.jpg), Übergänge Frame für Frame.
Für jede Einstellung eine Zeile:
| Zeit | Was soll man verstehen? | Versteht man es ohne Ton? | Namis Gefühl lesbar? | Fehler |
Dann die 12-Punkte-Bewertung aus scorecard.md (1-10, Begründung je Punkt).

## Was nicht messbar ist und darum immer per Auge
Ausdruck in Bewegung, Lippensync, Fußkontakt, Verständlichkeit ohne Ton, Hook, Pointe, ob ein Übergang Sinn ergibt.

## Ehrlichkeit
- Nichts als bestanden melden, was nicht geprüft wurde. Fehlt ein Werkzeug, steht das ausdrücklich im Protokoll.
- Schätzer kennzeichnen (Nami-Anteil = orange Pixel, ungenau bei orangen Kulissen).

## Ablage
Pro Folge `videos/XX/qa/runde1.md`, `runde2.md`, `runde3.md`. Abnahme erst ohne Note unter 7 und Teil 1 grün (oder begründete Ausnahme).
