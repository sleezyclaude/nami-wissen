# Nami 2D (Projekt A): Verbindliche Produktions-Checkliste
Stand 15.12.2026, ab Folge 24. Gilt für jede neue 2D-Folge. Projekt B (Blender) hat eigene Regeln in projekt-b-blender/STANDARD.md, hier wird nichts davon benutzt.
Alte Folgen (F01-F23) werden nicht angefasst. Änderungen an diesem Standard nur mit Grund (Daten oder Maurices Feedback) und mit Eintrag unten im Änderungsprotokoll.

## 0. Bestandsprüfung (15.12., alle vorhanden und lesbar)
Statistik: analytics/STATISTIK.md, messungen.csv, kanaele.csv, farbanalyse/ · Storytelling: research/storytelling/ (Standard, RETENTION_REGELN_v3, PAUSEN_STANDARD, Retention-Kurven F01-F18, tools/gaps.py) · Studio: IDENTITY_LOCK.md, identity_check.sh, qa/studio_qa.py, qa/scorecard.md, qa/REVIEW_PROTOCOL.md, LIBRARY.md, EPISODE_LOG.md, reference/ricks-clips/ · Prüfwerkzeuge: skills/claude-video-vision/watch.sh, skills/instagram-skill · Fehlerprotokolle: Projekt-Notizen animation-quality-rules, self-review-feedback, episodes-12plus (Lehren je Folge), F23 scorecard.

## 1. Die 12 wichtigsten Erkenntnisse (Quelle) → Regel
| # | Erkenntnis | Quelle | Regel in dieser Liste |
|---|---|---|---|
| 1 | Problem-Lösung bringt Abos (F15 93, F07 48, F08 41), Fakten 2-9 | Analytics 13.12. | B1 |
| 2 | Kurzer Storytelling-Schnitt hält am besten (F21 74 %, F22 66 % vs. F16-F20 53-59 %) | Analytics 15.12. | B2-B6 |
| 3 | Größter Absprung = "Schreib's mir"/"Folg mir" vor 75 % | Retention-Kurven F01-F18 | B5 |
| 4 | Absprung bei 0:01 = Einstiegsproblem, nicht Thema | TikTok-Diagnose 05.12. | B2, C1 |
| 5 | Hook-Bild muss den Auslöser zeigen (Klingel), nicht nur die Reaktion | F15 v4, F23 v3 | C1 |
| 6 | Bild zu leer → Blickfang in jeder Einstellung | F23 v2 (Maurice) | C4 |
| 7 | Top-Erklärvideos zeigen die Sache selbst, Nami saß immer frontal im selben Raum | Top-100-Analyse 13.12. | C5, E3 |
| 8 | Pose-Sprünge (Sitzen→Liegen) = schwächste Note (Animation 6) | F23 Scorecard | D1 |
| 9 | Kamerakreisen wirkt billig; langsamer gerader Push gut; Close-ups beim Reden gut | Maurice 12.-14.12. | E1-E2 |
| 10 | Pausen-Standard "Regie" wirkt natürlich, Nami nie schneller | Maurice 09./13.12. | F1 |
| 11 | Dunkler, kontrastreicher Look (F11) hält am besten; warme Figur vor kühlem Hintergrund | Farbanalyse 11./13.12. | C3 |
| 12 | Untertitel auf Nami/Grafik, Text aus dem Bild = wiederkehrende Fehler | F14, F15, F17, F22 | G2-G3 |

## A. Planung (vor jeder Zeile Code)
- [ ] A1 Thema: Problem-Lösung "Nami hilft" (4 von 5 Folgen), Alltagsproblem, das jede Hundebesitzerin kennt.
- [ ] A2 Fakten mit Quelle im SCRIPT.md belegt; Nicht-Belegtes als Namis Sicht formulieren.
- [ ] A3 Shot-Plan vor dem Bauen: pro Einstellung Zeit, Zweck ("was versteht man ohne Ton?"), Ort, Kamera, Namis Gefühl, Blickfang, Übergang.
- [ ] A4 Backup, bevor eine gemeinsame Datei (dog.ts, look.ts, captions.py) geändert wird: backups/<datum>_<grund>/.

## B. Storytelling
- [ ] B1 Satz 1 ≤ 3 s, Du-Form: Fehler oder Mythos der Zuschauerin. Ohne Vorwurf.
- [ ] B2 Wende bis Sekunde 4, ab Sekunde 3-8 sofort konkrete Szene (kein Anlauf, keine Ankündigung).
- [ ] B3 Eine Hauptfrage, Antwort bei 60-75 %. Alle 6-8 s ein sichtbarer Teil-Beweis.
- [ ] B4 Lösung in max. 3 Schritten, jeder Schritt im Bild vorgemacht.
- [ ] B5 Kein "Schreib's mir"/"Folg mir" vor 75 %; am Ende höchstens ein Aufruf ≤ 2 s. Echte Fragen sind ok.
- [ ] B6 Pointe zum Weiterschicken (Frauen 20-44, "Ich sag ja nur"), Ende als Loop zum ersten Bild.
- [ ] B7 Länge 35-42 s (Ziel 38), ~110-120 Wörter. Kürzen nur über Sätze, nie über Tempo.
- [ ] B8 Zahl im Bild = Zahl im Text. 25-50 % Kurzsätze.

## C. Bild, Zeichnung, Charakter
- [ ] C1 Bild 0 = Handlung mit dem Auslöser des Themas (Knall, Klingel, Leine …), Nami groß, Emotion sichtbar.
- [ ] C2 Nami nur aus studio/lib/dog.ts (Identity Lock). identity_check.sh = OK. Blume links bei Front, nie flip bei Front/Liegen (Kamera spiegeln). Kopf nie vom Körper getrennt.
- [ ] C3 Look: kühler, mittelheller Hintergrund, Nami Original-Orange mit Formlicht; Messziel Helligkeit 90-140, warm 35-70 %, dunkel 8-35 %, Sättigung 32-60 %.
- [ ] C4 Jede Einstellung hat einen bewegten Blickfang in der oberen Bildhälfte und eine gefüllte Kulisse (keine leeren Wände/Böden).
- [ ] C5 3-5 Orte, kein Ort trägt mehr als 40 % der Einstellungen. Mind. 1/3 der Einstellungen ohne Nami-Ganzkörper (Hände, Objekte, Makros, Menschen, Karten).
- [ ] C6 Menschen ganz zeigen oder sauber angeschnitten, Proportion ~2× stehende Nami, Arme realistisch.
- [ ] C7 Nebenfiguren nie vor Flächen in ähnlichem Ton (Halo/freier Grund). Deko auf Nami an ihren Ankern (A.head/A.face/collar).
- [ ] C8 Kleine Schrift auf Karten: Fredoka 600 ohne dicke Kontur. Kein Symbol doppelt mit anderer Bedeutung.

## D. Animation
- [ ] D1 Kein Posenwechsel im Bild ohne Übergang: Hinlegen/Aufstehen als Bewegung (Regler `down` in dog.ts) oder Schnitt in der Bewegung. Pose-Sprünge im fertigen Video: 0.
- [ ] D2 Laufen nur foot-locked (dist), Beine in Laufrichtung, Pfoten am Boden, settle beim Stoppen.
- [ ] D3 Jede Emotion über ACT_at-Track mit Ausholen/Nachschwingen (acting.ts), Gesicht UND Körper (Ohren, Rute, Kopfhöhe).
- [ ] D4 Reaktion auf Ereignisse: Blick zum Ereignis innerhalb 0,2-0,4 s, dann Körper. Nie starr in Einstellungen > 1,5 s (Atmung, Blinzeln, Blick).
- [ ] D5 Kein Bewegungsmuster in mehr als 2 Einstellungen gleich (Varianten in Tempo/Amplitude).
- [ ] D6 Zittern/Zucken ≤ 5 Hz; Easing immer (EIO/EO), keine linearen Sprünge.

## E. Kamera und Übergänge
- [ ] E1 Jede Einstellung: ruhiger gerader Push (≤ 7,5 %) oder feste Kamera mit Zweck. Kein Kreisen, keine Bögen, kein Schnitt-Ruck, kein Zoom vor dem Schnitt.
- [ ] E2 Close-up auf Namis Gesicht, wenn sie Gefühl zeigt oder direkt spricht.
- [ ] E3 Mind. 2 Match-Cuts oder bedeutungsvolle Übergänge (gleiche Form/Bewegung verbindet zwei Orte), max. 0,5 s.
- [ ] E4 Perspektivwechsel mit Grund: Hundehöhe für Angst/Größe, Makro für Ursache, Totale für Wirkung.
- [ ] E5 Schnitte auf 0,6-s-Raster (Musik 100 BPM) und auf Ereignisse.

## F. Ton, Sprache, Lip-Sync
- [ ] F1 Stimme Voice XtxuRNfvtd45OyWcp5jr, Eleven v4, Pausen-Standard Regie (TEMPO 1,12, MAXP 0,35, gezielt 0,3-0,8 s). gaps.py: ≥ 15 Pausen ≥ 0,25 s, ≥ 1 Pause ≥ 0,5 s, keine > 1,0 s.
- [ ] F2 Samplerate prüfen (alles 48 kHz, resample), Wortzeiten ~0,1 s Versatz beachten.
- [ ] F3 Mund folgt Wortzeiten; Voiceover-Momente (Nami nicht im Bild oder Rücken) ohne Mund.
- [ ] F4 Musik A1/A4 ~20 dB unter der Stimme, Dip an der Wende. Lautheit −15 ± 1 LUFS, True Peak ≤ −1 dB.
- [ ] F5 Jede Handlung mit eigenem Geräusch; kein Woosh, keine Dauer-Ambience, Schnitt-Ton hell und leise.

## G. Format und Plattform
- [ ] G1 1080×1920, 30 fps, BT.709, nur Fassung MIT Untertiteln.
- [ ] G2 Oben kein Text und keine Emojis. Untertitel ohne Kasten, max. 2 Wörter, Band y 1000-1250 (pro Einstellung SHOTY), nie über Nami, Menschen oder Grafiken, nie über einen Schnitt.
- [ ] G3 Safe-Zones (max. 780 px breit, Titel y 330-600 beim Cover). Prüf-Overlay vor Abgabe.
- [ ] G4 Mitliefern: Cover, YOUTUBE.md (YT-Titel/Beschreibung/3-5 Hashtags, IG-Caption + max. 5 Hashtags, TikTok-Caption, angepinnter Kommentar kurz).

## H. Qualitäts-Gate (mind. 3 Runden: Vorschau → Vorschau → Endrender)
Pro Runde: studio_qa.py + identity_check.sh + watch.sh (Maschine) UND Kontaktbogen 0,5 s + jede Einstellung einzeln + Übergänge Frame für Frame (Auge). Ablage videos/XX/qa/runde1-3.md.
Bewertung 1-10 je Punkt, Abgabe erst, wenn kein Punkt < 7 (sonst Ausnahme mit Begründung):
1. Charakterkonsistenz · 2. Zeichenqualität · 3. Animationsqualität · 4. Szenenübergänge · 5. Kameraführung · 6. Storytelling/Spannungsbogen · 7. Ton und Synchronisierung · 8. Bildfehler/Renderfehler · 9. Format (Länge, Zonen, Untertitel) · 10. Gesamteindruck
Plus: "Erwartete Verbesserung gegenüber der Vorfolge" (Ziele vorher festlegen, nachher messen) und verbleibende Probleme ehrlich auflisten. Render fertig ≠ Folge fertig.

## I. Lernschleife nach jeder Folge
EPISODE_LOG.md-Eintrag: angewendete Erkenntnisse · sichtbare Verbesserungen (mit Messwert) · offene Probleme · was gut funktioniert hat · Fehler, die nie wieder auftreten dürfen (→ Liste unten) · neue Standards (→ diese Checkliste) · Zuschauerwerte nach 24-48 h nachtragen.

## Fehler, die nie wieder auftreten dürfen
Untertitel auf Namis Mund/Gesicht · Text über Bildrand · doppelter Text oben/unten · Blume springt (flip bei Front) · Kopf vom Körper getrennt · Welle/Objekt läuft durch Nami (Ebenen) · Ton driftet (Samplerate) · eingefrorene Frames vor Schnitten · Kamerakreisen · Woosh/Grillen · Nebenfigur verschwindet im Hintergrund · Pfoten schweben/rutschen · Pose springt im Bild · leere Kulisse ohne Blickfang.

## Änderungsprotokoll
- 15.12.2026 v1 aus allen Analysen bis F23 (Maurices Produktionsauftrag "Qualitätssprung 2D").
- 15.12.2026 v1.1 nach F24: Zusatzregeln aus der QA (Grund: 14 Fehler in 3 Runden)
  - C9 Arme: Mensch greift nur zu Dingen in Armreichweite seiner sichtbaren Figur; nie Arm vom Bildrand ohne Person.
  - C10 Vordergrund-Möbel (fg-Ebene) nur in Einstellungen, in denen Nami wirklich dahinter ist.
  - C11 Makro/Close-up: Gesicht unter y 1250 oder Untertitel per SHOTY über den Kopf, nie aufs Gesicht.
  - H4 Detektor-Schnitte bei Blitzen/Feuerwerk von echten Schnitten trennen, bevor gewertet wird.
- 15.12.2026 v1.2 (Maurice, Entscheidung): C11 ersetzt. Wenn Nami spricht, steht sie mittig und ganz im Bild (Gesicht ca. y 1100-1500, nie nach unten abgeschnitten). Die Untertitel weichen aus: per SHOTY über ihren Kopf (y 650-900), nicht Nami nach unten schieben. Grafiken (Herzen, Karten) nicht in die Untertitel-Höhe der Einstellung legen.

## Upgrade-Standard ab F27 (Maurice 16.12., 1-3 h pro Reel)
- [ ] Jede Kulisse 3 Ebenen: unscharfer Vordergrund nur am Rand (fgCandle/fgGlass/tableLegs, Parallax 1,5-1,7), Nami scharf, Hintergrund weich (bg3 blur). Kontaktschatten (contact) unter Nami und Objekten, Staub im Lampenlicht (dust/lampCone).
- [ ] Kamera: floatCam (Drift) statt pushIn; höchstens eine motivierte Ranfahrt pro Abschnitt; Rack-Focus (layerBlur + rack) zwischen Auslöser und Figur; Whip-Pan nur auf die Pointe.
- [ ] Mindestens 4 gestaltete Übergänge (TRANS-Liste): Morph (morphPath/flubber), Eintauchen (TR_zoomThrough), Rute-Wisch (TR_tail), Leinwand-Schwenk, Iris, Kamera-Schwenk (TR_tilt). Harte Schnitte nur, wo sie erzählen.
- [ ] Bewegung mit EZ-Kurven (bezier-easing) und Feder (springTo/springKick) für Nachschwingen; nie linear.
- [ ] Mindestens eine Erklär-Welt „in Namis Kopf“ oder Röntgen/Puls-Wellen/Ringe (pulseRings, hiRing, lightPath) statt bloßer Grafik.
- [ ] Linien-Hierarchie LW: Nami (dog.ts) > Figuren 7 > Objekte 6 > Grafik 5 > Hintergrund 3; dunkle Schrift auf Weiß ohne Kontur.
- Bausteine: studio/lib/fx2d.ts (Kopie aus F27 v2, braucht flubber, bezier-easing, simplex-noise, transitions.ts). Vorlage: videos/27-nami-betteln/source/.
