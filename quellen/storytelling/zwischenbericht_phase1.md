# Zwischenbericht Phase 1 (13.12.2026)
Grundlage: 66 gemessene Shorts (47 fremde + 19 Nami), 16 Bild-für-Bild-Analysen.
Details: data/messung_stichprobe_v2.md, data/segmente_6videos.md, video_breakdowns_teil1.md + teil2.md, sources.md.

Kennzeichnung: **GEMESSEN** = Messkette auf Maurices PC (WhisperX, Praat, PySceneDetect). **GESEHEN** = Kontaktbögen/Einzelbilder. **BELEGT** = Studie in sources.md. **GEDEUTET** = meine Interpretation, nicht bewiesen.
Ehrlich: Ich höre nicht, ich messe. Aussagen zu Stimme beruhen auf Tonhöhe, Lautstärke, Pausen, Tempo, nicht auf Hören.

## 5 Kernbefunde
1. **Atem fehlt.** GEMESSEN: Nami pausiert zwischen Sätzen Ø 0,04-0,06 s, nur 4-5 % der Satzgrenzen erreichen 0,25 s. Profis 0,17-0,48 s (Zack, Kurzgesagt: 100 % der Satzgrenzen ≥ 0,25 s). Kurzgesagt spricht innerhalb der Sätze sogar schneller (Sprechzeit ~240 WpM), lässt aber 0,48 s zwischen den Sätzen. BELEGT: Wörter nach einer stillen Pause bleiben besser im Gedächtnis (MacGregor u. a. 2010). GEDEUTET: Nicht das Tempo ist zu hoch, sondern die Pausen fehlen. Passt zu Maurices Gefühl "fast zu schnell".
2. **Bild beweist statt illustriert.** GESEHEN: Erfolgreiche Videos zeigen den Beweis ab Frame 0 (Ereignis, Reaktion, Absurdes). Nami startet oft mit Titelkarte (F07, F16). Rick's Clips misst Physik mit Münze und Papier, statt ein Diagramm zu zeigen.
3. **Schnitt auf das Ereignis, nicht auf den Satz.** GEMESSEN: Zack/Rick schneiden 71-93 % mitten im Satz; Nami 92-100 % genau an der Satzgrenze. GEDEUTET: Bild und Ton im Gleichtakt wirken wie Folien.
4. **Faktenlisten brauchen einen Rahmen mit EINER Spannungsfrage.** GESEHEN: Krimi (Kurzgesagt: "Wer in deiner Küche hat dich getötet?"), Countdown (What If), Sketch mit Fakt als Pointe (Axolotl, 128 Mio., wenigste Schnitte, meiste Pausen), falsche Fährte → Wende → Beweis (True Story), Mythos → Umkehr in 3 Sätzen (PolyPets3D, 17 s, 275k bei 252 Abos). Passt zu Namis Daten: Fakten-Folgen F16-F19 bringen 2-9 Abos, Problem-Lösung 20-93.
5. **Leere Ankündigungen und frühe CTAs kosten.** GESEHEN: F11 und F16 je 3 Ankündigungen ohne sofortige Einlösung; F16 hat den CTA bei 5 s, bevor man etwas bekommen hat. Fremde Videos lösen Ankündigungen sofort ein, CTA fast nie oder am Ende.

## Fund in F16 (Produktionsfehler, GESEHEN)
- Grafik "IM SCHNITT 40 WÖRTER", Stimme sagt 89.
- Grafik "REKORD 89 → 176", Stimme sagt 215.
- Kommentar-Karten sehen aus wie echte Nutzerkommentare (Täuschungsrisiko).
Vorschlag: Zahlen in Grafiken automatisch gegen das Skript prüfen (auch Kurzgesagt hatte so einen Fehler: 38 vs. 35 g/l).

## Weitere Beobachtungen
- Rick's Clips: Spannung durch dreifach steigenden Spott; Stimme spielt Figuren (+5 bis +9 Halbtöne über Erzählton). GEMESSEN.
- El Margo: bewusstes Schweigen beim Ereignis (bis 2 s). Fehlt bei Nami komplett. GEMESSEN.
- ARD/Rütter "Darum bellt dein Hund, wenn es klingelt" (1,7 Mio.) = direktes Vorbild für F23: Ursache = der Hund lernt die Hektik des Haushalts; Wende = das Bellen gilt dem eigenen Menschen.

## Grenzen
- Pausen erst ab 0,25 s sicher messbar (20-ms-Raster). Einzelne Tonhöhenwerte können Oktavfehler haben, Mediane sind robust.
- Emotionserkennung abgeschaltet (Modell lieferte Rauschen). Keine Retentionsdaten fremder Videos: Ursache-Wirkung ist gedeutet, nicht bewiesen.
- Stichprobe = YouTube-Shorts mit ≥100k über Suche, nicht zufällig.

## Nächste Schritte (ohne Eingriff in Skriptmethodik oder Produktion)
1. hook_analysis.md, retention_mechanics.md, voice_analysis.md (Phasen 2-3) mit Fachliteratur (Loewenstein 1994 Informationslücke, Narrative Transportation, Sprechtempo und Verstehen).
2. storytelling_formats.md: Rahmen-Formate gegen Namis echte Retention (Phase 4).
3. nami_script_method.md mit 12-Felder-Vorlage (Phasen 5-6).
4. 3 Testskripte A/B/C zu einem Thema + Sprachproben mit Namis Stimme, gemessen durch dieselbe Kette (Phase 7).
5. Dossier + Nami Storytelling Standard (Phasen 8-10).
