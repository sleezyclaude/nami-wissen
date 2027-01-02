# Pflicht-Kurzfassung: Die Regeln, die nie vergessen werden dürfen
Stand 16.12.2026. Details und Herkunft in den Themen-Dateien.

## Arbeitsweise mit Maurice
1. Maurice schreibt Deutsch; Antworten warm, einfach, ohne Floskeln. Zielgruppe der Videos: **Frauen 20-44**.
2. **Skripte entscheidet Claude selbst** nach Storytelling-Standard + Prüfer (13.12.), Maurice nur Thema/Richtung fragen.
3. Selbstständig iterieren (bauen → rendern → prüfen → verbessern), technische Entscheidungen nicht rückfragen, mit fertigen Ergebnissen melden. Er will morgens ein perfektes Video sehen.
4. **Alte Folgen nie ungefragt ändern.** Backups vor jeder Änderung gemeinsamer Dateien (`backups/<datum>_<grund>/`).
5. **2D (Projekt A) und 3D/Blender (Projekt B) strikt getrennt.** 3D pausiert seit 16.12.; Fokus komplett 2D.
6. Fremde Skills/Repos erst selbst prüfen (Lizenz, Code), dann nutzen.
7. Posten nur mit Maurices OK im Chat.

## Nami
8. Shiba-Inu-**Hündin**, immer „sie/ihr“. Von der Seite nur die neue Ansicht seit 22.12. (beide Augen sichtbar, kurze runde Beine, Po bündig, regeln/04). Design nie ändern (Identity Lock, `studio/lib/dog.ts`, `identity_check.sh` = OK). Keine Haare auf dem Kopf, Knick-Ohr rechts, Blume am Ohr (Front: Blume links im Bild), türkises Halstuch. Kopf nie vom Körper getrennt. **Nie `flip` bei Front-/Liegeposen** (Kamera spiegeln).
9. Nami ist Host und erzählt jede Folge selbst, spricht sichtbar mit Lippensync. Stimme ElevenLabs `XtxuRNfvtd45OyWcp5jr`, Eleven v4, Zahlen ausschreiben.

## Inhalt
10. Hauptformat **Problem-Lösung „Nami hilft“** (4 von 5 Folgen) – bringt Abos. Fakten-/Dating-Themen halten gut, bringen aber kaum Abos.
11. Satz 1 ≤ 3 s, Du-Form, Fehler/Mythos der Zuschauerin ohne Vorwurf; Wende bis s 4; ab s 3-8 sofort konkrete Szene. Kein Anlauf.
12. **Kein „Schreib's mir“/„Folg mir“ vor 75 %**, am Ende max. 1 Aufruf ≤ 2 s. Echte Fragen ok.
13. Pointe zum Weiterschicken („Ich sag ja nur“), Ende als Loop. Länge 32-42 s (Ziel ~38). Fakten prüfen, Zahl im Bild = Zahl im Text.

## Stimme
14. Pausen-Standard „Regie“: TEMPO 1,12, MAXP 0,35, gezielte Pausen 0,3-0,8 s an Hook/Wende/Pointe. **Nami nie schneller sprechen lassen**; kürzen nur über Sätze.

## Bild
15. Bild 0 = Handlung mit dem Auslöser des Themas, Nami groß, Emotion. „Das Bild erklärt, nicht nur die Stimme.“
16. Upgrade-Stil ab F27 ist Standard: 3 Ebenen + Parallax + Tiefenunschärfe + Kontaktschatten, Drift-Kamera, gestaltete Übergänge (Morph/Match/Rute-Wisch), Erklär-Welt „in Namis Kopf“, saubere Kanten + Linienhierarchie. Kein KI-Slop-Look.
17. **Kein Kamerakreisen/keine Bögen.** Ruhiger Push oder Drift; Nami fährt beim Zoom mit dem Raum mit (nie Standbild). Close-ups auf Namis Gesicht beim Reden. **Beim Erklären Nami mittig und ganz im Bild, nie unten in der Ecke (20.12.).**
18. Jede Einstellung: gefüllte Kulisse + bewegter Blickfang oben. 3-5 Orte. Nami ≤ 40 % im Bild. Kühler Hintergrund, warme Nami.
19. Keine Pose-Sprünge (Regler `down`), Pfoten am Boden, Beine in Laufrichtung, Leine/Hand hinter Nami zeichnen.

## Text
20. **Oben kein Text, keine Emojis.** Untertitel ohne Kasten, max. 2 Wörter, Inter ExtraBold 116, weiß + Kontur #261724, aktives Wort gelb #FFD23F, Band y 1000-1250 – nie über Nami/Menschen/Grafiken, nie über einen Schnitt. Spricht Nami mittig, weichen Untertitel über ihren Kopf aus (y 650-900).
21. Safe-Zones: Text max. 780 px breit, nichts Wichtiges y < 285, rechts x > 930 (y 1000-1700) frei.
22. Nur Fassung MIT Text liefern. **Keine Quellen-Einblendung im Video, Quellen nur in der Beschreibung (20.12.).**

## Ton
23. Fester Hintergrund-Sound (A1/A4, Weihnachten: weihnacht_leicht_A/B) ~20 dB unter der Stimme, Schnitte auf 100-BPM-Raster. **Kein Woosh, keine Grillen/Dauer-Ambience.** Echte Pfotenschritte. **Ab 01.01.2027 Geräusche aus Earshot (regeln/07), begleitend, nie lauter als bisher.** Lautheit −15 LUFS, Peak ≤ −1 dB.

## Abgabe
24. Mind. 3 QA-Runden mit 10-Punkte-Note (kein Punkt < 7), `studio_qa.py`, `identity_check.sh`, **`watch.sh` (Pflicht vor jeder Präsentation)**, IG-Skill-Check, Zonen-Overlay. Fehler selbst beheben, dann zeigen.
25. Mitliefern: Cover nach **regeln/09_cover-thumbnails.md (COVER-MASTER)**: vorher ganz lesen, Prüfliste abhaken, Cover-Log eintragen. Formate rotieren (Zahl/Vergleich/Situation/Gesicht/Nah), max. 3 Wörter, Motiv aus dem Video. Dazu YOUTUBE.md + TEXTE_OPTIMIERT.md nach content-intelligence/MASTER_CONTENT_RULES.md (YT-Titel/Beschreibung/3-4 Hashtags, IG-Caption + max. 5 Hashtags, TikTok-Caption, kurzer angepinnter Kommentar).
