# Bild, Animation, Kamera, Look
Verbindlich: `quellen/studio/CHECKLISTE_2D.md` Abschnitte C, D, E + „Upgrade-Standard ab F27“.

## Grundsätze
- **„Das Bild erklärt, nicht nur die Stimme“** (Master-Direktive 13.12.). Top-Erklärvideos zeigen die Sache selbst (Innenansicht, POV, Maßstabswechsel).
- Saubere, cleane Animationen, wenig Schnickschnack (01.12.) – aber Kulisse gefüllt, jede Einstellung mit bewegtem Blickfang in der oberen Hälfte (F23 v2: „Bild viel zu leer“).
- **Bild 0 = Handlung mit dem Auslöser des Themas** (Klingel, Knall, Leine), Nami groß, Emotion sichtbar. Hook-Bild zeigt den Auslöser, nicht nur die Reaktion (F23 v3).
- Shot-Plan vor dem Bauen: pro Einstellung Zeit, Zweck („was versteht man ohne Ton?“), Ort, Kamera, Gefühl, Blickfang, Übergang. 3-5 Orte, kein Ort > 40 % der Einstellungen, Nami ≤ 40 % im Bild, ≥ 1/3 Einstellungen ohne Nami-Ganzkörper.

## Upgrade-Stil (Maurice 16.12., Standard für alle neuen 2D-Folgen: „sonst super, der Stil soll beibehalten werden“)
1. Clean Kanten + Linienhierarchie: Nami dick > Figuren 7 > Objekte 6 > Grafik 5 > Hintergrund 3.
2. Gestaltete Übergänge (mind. 4): Morph (flubber), Match-Cut, Eintauchen, Rute-Wisch, Leinwand-Schwenk, Iris. Bezier-/Feder-Easing mit Nachschwingen.
3. Erklär-VFX „in Namis Kopf“: Brain-View, Barometer, Puls-Wellen, Ringe, Röntgen.
4. 3 Ebenen + Parallax + Tiefenunschärfe + Kontaktschatten + Staub/Licht.
5. Drift-Kamera (`floatCam`), Rack-Focus, Whip-Pan nur auf die Pointe.
6. Libraries: flubber, bezier-easing, simplex-noise (nicht GSAP/Lottie/Rive). Bausteine `studio/lib/fx2d.ts`, Vorlage `videos/27-nami-betteln/source/`.
- 1-3 h Arbeit pro Reel statt 30-60 Min. Konzept-Doc https://claude.ai/artifact/ApXghB2EQFHTde5VCPre5o

## Kamera
- **Kein Kreisen, keine Bögen, kein Atem-Zoom, kein Schnitt-Ruck** (12./13.12.: wirkt billig). Ruhiger gerader Push ≤ 7,5 % oder Drift, keine Standbilder.
- **Nami fährt beim Zoom mit dem Raum mit** (16.12.): GLUE_SIZE pro Einstellung, 2D-Ebene um die Vergrößerung in Namis Tiefe skalieren; Folgeeinstellung mit gleicher Kamera setzt Push fort (PUSH_FROM). Pflicht.
- Close-ups auf Namis Gesicht beim Reden sind gut. Kein Push mit ease-in-out vor dem Schnitt (eingefrorene Frames).
- Perspektive mit Grund: Hundehöhe für Angst, Makro für Ursache, Totale für Wirkung. Schnitte auf Ereignisse + 0,6-s-Raster.

## Look/Farbe
- Kühler, mittelheller Hintergrund, Nami Original-Orange mit Formlicht/Rim; Grading nur auf die Kulisse (`look.ts`). Messziel: Helligkeit 90-140, warm 35-70 %, dunkel 8-35 %, Sättigung 32-60 %. Hintergrund: Orange auf Creme = keine Trennung (Farbanalyse Top-100).
- Nacht-Look (F11-Stil: blaue Stunde, warmer Lichtkegel, Nami hell) hält am besten; Nacht-Themen immer im Nacht-Look. Test hell/Nacht abwechselnd (seit 12.12.).
- Weihnachtslook (F25-F28): Girlande, Schnee, Lichterketten, Weihnachtsmusik.
- Kantenglättung und Schwarzwerte sauber (BT.709), keine Treppchen, keine flackernden Outlines/Schatten, dünne Geometrie vermeiden.

## Animation
- Easing immer (EIO/EO, Emil-Kowalski-Werte: ease-out cubic-bezier(0.23,1,0.32,1), ease-in-out (0.77,0,0.175,1)), Overshoot/Settle, Staffelung 30-80 ms ungleich. Zittern ≤ 5 Hz.
- Keine Pose-Sprünge im Bild (Hinlegen/Aufstehen als Bewegung). Laufen foot-locked, Pfoten am Boden, Beine in Laufrichtung, nie rückwärts; Seitenansicht nur quer zur Kamera. Kein „run“ auf kurzer Strecke.
- Reaktion: Blick zum Ereignis in 0,2-0,4 s, dann Körper. Nie starr > 1,5 s (Atmen, Blinzeln). Emotion über Gesicht UND Körper (Ohren, Rute, Kopfhöhe).
- Kein Bewegungsmuster in > 2 Einstellungen gleich.
- Pfeile/Leinen per Code an Körperpunkte gekoppelt. **Leine/Hand/Ziel-Ringe HINTER Nami zeichnen**; beim Füttern Arm hinter Nami, nur Objekt am Maul vorn (F27/F28).
- Ebenenfehler vermeiden (Welle läuft durch Nami, F12).

## Menschen und Nebenfiguren
- **26.12.2026 Maurice (F37-F42): „das wichtigste ist das Größenverhältnis zum Mensch“, Nami wirkte neben Frauchen teils zu groß.** Fester Maßstab: Nami (Zeichengröße z) = 0,55 × Körperhöhe der Person, sitzend auf dem Sofa und beim Knien auf deren stehende Höhe gerechnet; in jeder Einstellung mit Mensch gleich, vor dem Rendern alle Folgen nebeneinander vergleichen. Nahaufnahmen ohne Mensch dürfen groß sein.
- **26.12.2026 Maurice: nie ein dritter Arm.** Jede Person hat genau zwei Arme aus EINER Figur; keine zusätzlichen Hände/Arme über eine stehende Person legen. Nie dieselbe Person beim Überblenden doppelt. Haarfarbe von hinten = von vorn.
- 26.12.2026 Übergänge: keine Überblendung zwischen zwei Einstellungen mit derselben Figur an anderer Stelle (wirkt wie dritter Arm oder zwei Namis). Dafür weicher Wisch, Schieben oder sauberer Schnitt.
- 28.12.2026 (Claude, F43): Auch der Übergang „zoomin“ der Engine blendet zwei Namis durchscheinend übereinander. In Szenen mit Nami auf beiden Seiten nur Kreis, Schieben, Rute oder harten Schnitt nehmen.
- **28.12.2026 Maurice (F44-Cover): „die hand ist nicht richtig“** (Daumen hochgeklappt, Finger verschmolzen). Große Hände immer mit vier einzelnen Fingern, richtig sitzendem Daumen, Nägeln und Bündchen zeichnen. Baustein `handL` in videos/44-nami-katze-silvester/source/folge/shots.ts.
- **26.12.2026 Maurice: nie auf der Stelle laufen.** Boden bewegt sich genau so schnell wie der Standfuß (Fuß klebt am Boden), dazu Spuren/Grasbüschel, damit man die Strecke sieht; Figuren wandern leicht durchs Bild. Bausteine: `footLock`, `walkies`, `tracks`, `DOG` in _skripte-f37-f42/engine.
- **28.12.2026 Maurice (F45-F47, Fassung 1): „die katze läuft rückwärts, falsche beinbewegung ... achte auf jede szene wo die katze läuft“.** Ursache: Die Pfote hob sich, während sie nach hinten ging. Regel für alle Tiere: Pfote in der Luft geht nach vorn, Pfote am Boden bleibt stehen. Nur noch `catWalk` (eng/cat.ts) mit echter Strecke in Pixeln nehmen, nie `catGo`. Vor dem Rendern jede Lauf- und Sprungszene als Bildfolge (alle 2 bis 4 Bilder) ansehen.
- **28.12.2026 Maurice (F46, F47):** Hände, Arme und Gegenstände: Unterarm nie dicker oder länger als der andere Arm derselben Person; Tassen liegen sichtbar in der Faust (`mugHand` in eng/minka.ts, die alte Hand darunter ganz verdeckt); auch kleine angebotene Hände mit `handL` zeichnen.
- Ganze Person oder sauber angeschnitten, ca. 2× stehende Nami. Hände fest mit dem Arm verbunden (`armPath`/`arm2`), Arme nur in Reichweite, nie Arm vom Bildrand ohne Person, nie Gummiarme; verschränkte Arme als Pose. Offen: Menschen wirken noch steif.
- Nebenfiguren nie vor Flächen in ähnlichem Ton (Halo, freier Grund). Wölfe/andere Hunde = nami() mit anderer Palette.
- Keine Menschen im Hintergrund unter dem Tisch (F27-Fix).

## Grafiken/Karten
- Kleine Schrift auf Karten: Fredoka 600 ohne dicke Kontur auf hellem Feld. Kein Symbol doppelt. Erklärbilder gegenüberstellen (leer vs. voll). Draufsicht-Karten erklären Wege.
- Kommentare als echte kleine Kommentarkarten, nicht nur Sprechblasen.

## Langvideos 16:9 (Maurice 2.1.2027)
- **Aufbau wie ein Kurzfilm:** eine durchgehende Storyline (z. B. Namis Runde durch mehrere Orte, das Licht wandert vom Nachmittag in den Abend), Nami erklärt alles auf dem Weg. Bei Shorts zählt schneller Schnitt, beim Langvideo flüssiger Ablauf.
- **Übergänge flüssig und satisfying statt harter Schnitte:** Pfeiler-Wischer (Baum, Pfeiler, Wand zieht vorne durchs Bild, dahinter die nächste Szene), Whip-Pan mit Motion Blur, Kameraschwenks, Durchflug, Match-Cut, Morph, Kran. Harter Schnitt nur auf eine Pointe (Ziel: max. 1-2 pro Video).
- Motion Graphics (Wunsch 70 %) leben in der Welt (Schilder, Tafeln, Schaufenster, Karten wie Blätter), Nami ist in jeder Grafik sichtbar und erklärt. 30 % Animation mit Handlung.
- Hook im Du-Stil mit Wiedererkennen, z. B. „Hörst du öfter, dass dein Hund aussieht wie du?“
- Erstes Skript nach diesem Standard: „Was sagt deine Hunderasse über deinen Charakter?“ https://claude.ai/artifact/XDSWbNeUGca5NpdetCrTJW
