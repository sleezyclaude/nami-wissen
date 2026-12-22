# Qualitätsprüfung vor jeder Abgabe
Volltexte: `quellen/studio/CHECKLISTE_2D.md` (Abschnitt H + „Fehler, die nie wieder auftreten dürfen“), `REVIEW_PROTOCOL.md`, `scorecard.md`.

## Pflicht-Ablauf
1. **Selbst als neutrale Zuschauerin anschauen** (seit 03.12.): Kontaktbogen alle 0,5 s mit Untertiteln, jede Einstellung einzeln, Übergänge Frame für Frame. Schwächen selbst beheben, dann erst zeigen.
2. **`bash /mnt/project-files/skills/claude-video-vision/scripts/watch.sh <mp4> /tmp/vvXX`** (Pflicht seit 12.12. vor JEDER Präsentation): sheet.jpg + audio.png ansehen, analyze.json/loudness lesen.
3. `studio/qa/studio_qa.py` (22 Prüfungen) + `identity_check.sh` (Nami-Identität, Hals/Kontinuität).
4. IG-Skill: `ig_check.py` (Caption: Suchbegriff+Hook in den ersten 125 Zeichen, max. 5 Hashtags), `reel.py zones`, `reel.py frames` + Cover im 3:4-Raster.
5. Zonen-Overlay (Safe-Zones), Frame-Differenzen (keine eingefrorenen Frames, keine Sprünge außer an Schnitten), Flacker-Check, Lip-Sync, Laufrichtung, Samplerate.
6. **Mind. 3 Runden** (Vorschau → Vorschau → Endrender), Ablage `videos/NN/qa/runde1-3.md`.

## Bewertung (Maurice 15.12., je 1-10, kein Punkt < 7)
1 Charakterkonsistenz · 2 Zeichenqualität · 3 Animationsqualität · 4 Szenenübergänge · 5 Kameraführung · 6 Storytelling/Spannungsbogen · 7 Ton/Sync · 8 Bild-/Renderfehler · 9 Format (Länge, Zonen, Untertitel) · 10 Gesamteindruck. Ehrlich bewerten (Selbstnoten waren oft zu hoch), Restprobleme auflisten, Lehren in die nächste Folge tragen (`EPISODE_LOG.md`).

## Typische Fehler, die Maurice bemerkt hat (nie wieder)
Untertitel auf Mund/Gesicht/Körper · Text über den Bildrand · doppelter Text oben/unten · Blume springt (flip) · Kopf vom Körper getrennt · Objekt läuft durch Nami · Ton driftet · eingefrorene Frames vor Schnitten · Kamerakreisen · Woosh/Grillen · Nebenfigur verschwindet im Hintergrund · Pfoten schweben/rutschen · Pose springt · leere Kulisse · ruhiger Anfang ohne Action · gleichförmige Totalen mit kleinen Figuren · Gesagtes nicht gezeigt · Details zu klein fürs Handy · Emotionen nur in den Augen · Nami als Standbild beim Zoom · Knochen im Auge statt auf der Decke (Platzierung prüfen).

- **Selbst auf Fehler prüfen, bevor Maurice sie findet (22.12.2026, Maurice zu F34):** Neben Bildfehlern auch Inhalt (ist der Tipp sinnvoll?) und Anschluss prüfen: Leine, Halstuch, Kleidung, Requisiten müssen über alle Szenen gleich bleiben. In F34 verschwand die Leine nach dem Wald, das Halstuch fehlte in Pose „sneak“ (Kopf verdeckt es, dafür „walk“ nehmen).
