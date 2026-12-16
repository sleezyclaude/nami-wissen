# Folgen-Vergleich (Continuous Improvement)

Nach jeder Folge: was besser wurde, was bleibt, was in die Bibliothek wandert.

## Ausgangslage (Messung 13.12., studio_qa.py)
| Folge | QA | Helligkeit | warm % | dunkel % | Länge | Lautheit | größte Bildwelt |
|---|---|---|---|---|---|---|---|
| F15 | 12/21 | 179 | 90 | 6 | 48,5 s | -17,7 | – |
| F19 | 12/21 | 196 | 73 | 4 | 50,5 s | -17,4 | – |
| F22 Nacht | 13/22 | 107 | 82 | 6 | 42,4 s | -15,4 | 47 % |

## 13.12. F22 im Studio-Look (gleicher Schnitt)
- v1: QA 17/22. Besser: Nami hebt sich ab, keine Linienfehler, Lautheit -14,9, True Peak -1,4, 8 Bildwelten, größte 28 %. Neu kaputt: zu dunkel (87) und zu kalt (warm 6,5 %).
- v2 (blueHour heller/wärmer): Standbilder Helligkeit 99, warm 37 %, dunkel 15 %. Ganzes Video: siehe f22_studio_look_test_v2.mp4.
- Bleibt (nur mit neuem Schnitt lösbar): 42,4 s zu lang, eine Einstellung 0,6 s, eine 5,4 s, Bildsprache alt.
- In die Bibliothek: look.ts blueHour v2, perform.ts.

## 13.12. Cinematic World 2.0 Demo "Es klingelt" (7,6 s, ohne Stimme)
- Neu: Makro mit Schärfentiefe, sichtbarer Ton (Ringe), Match-Cut Ring → Türglas, Hundeperspektive, Zeitlupe, Pendel- und Ball-Physik, Kamerafahrt mit Galopp, Zoom durchs Türglas, Ursache → Wirkung (Paket + Fußspuren).
- Erkenntnis: Vordergrund (Hand, Messing) ungegradet lassen, sonst wird Haut grau.
- In die Bibliothek: world3d.ts, camera.ts, transitions.ts, Welten doorstep + hallway.

## Vorlage für jede neue Folge
- QA vorher/nachher, 12-Punkte-Schnitt, Zuschauerwerte nach 24 h (0:01-Halten, Ø Wiedergabe, Abos)
- Besser geworden:
- Bleibt offen:
- Neu in der Bibliothek:

## 15.12. F24 „Silvester-Angst“ (erste Folge nach CHECKLISTE_2D.md)
- QA: studio_qa 15/22 (Rest erklärt in videos/24-nami-silvester/qa/runde3.md), 10-Punkte-Schnitt 8,0, alle Punkte ≥ 7. 3 QA-Runden, 14 Fehler gefunden und behoben.
- Besser geworden ggü. F23: 0 Posen-Sprünge (neuer Regler `down` in lib/dog.ts: Stehen/Gehen → Liegen als eine Bewegung), Untertitel nie über Nami/Menschen (Close-ups tiefer, Makro mit eigener Untertitelhöhe), Einstellungen ohne Nami-Ganzkörper 9/18 (F23 ~6/19), Stimme nach Pausen-Standard (max 0,59 s), Musik setzt erst nach dem Hook ein.
- Bleibt offen: nur 1 Match-Cut, Wohnzimmer 14/18 Einstellungen, IK-Arme über große Strecken wirken schlauchartig.
- Nie wieder: Arme vom Bildrand ohne sichtbare Person; Vordergrund-Möbel (fg-Ebene) in Einstellungen, in denen Nami davor steht; Fenstersprossen/Zitterlinien über Gesichter.
- Neu in der Bibliothek: dog.ts `down`, Welten silv + street (videos/24-nami-silvester/source/worlds24.ts), Böller/Rakete/Herzschlag/Rollladen-Sounds (source/audio/ep24_audio.py).

## F25 „Giftige Plätzchen“ (Nami hilft Teil 3), 16.12.
- QA studio_qa 20/22 (F24 15/22), 10-Punkte-Schnitt 8,2 (F24 8,0). 39,6 s, -15,0 LUFS.
- Umgesetzt aus F24: 3 Übergänge statt 1 (Rosine → Körper, Eintauchen, Messuhr-Match-Cut), 4 Orte (Küche, Wohnzimmer, Körper innen, Straße), kein Ort > 40 %, Nami-Anteil 77 → 53 %, Arme nur von sichtbaren Personen. Neue Regel 15.12. (Nami mittig, Untertitel per SHOTY darüber) von Anfang an.
- Runde 1 fand 9 Fehler (u. a. Plakette auf Untertitel-Höhe, Tante-Arm über Namis Gesicht, Pullover-Farbe wechselte zwischen Szenen), Runde 2 noch 2 Untertitel-Höhen.
- Offen: Arme beim Hochheben lang, Menschen steif, Nami-Anteil > 45 %.
- Nie wieder: Kleidung einer Figur pro Szene prüfen (Kontinuität); Grafiken nie auf die Untertitel-Höhe der Einstellung.
- Bibliothek neu (p25_shots.ts): cookie(), plate(), tableEdge(), rankBadge(), choco()+danger(), kidneys(), insideBG(), gauge()+ring30(), pack(), vetSign(), crumbs(), glasses(); womanClose mit top-Farbe; Welt „kitchen“ + Weihnachts-Wohnzimmer „xmas“ (worlds25.ts).

## F26 „Knurren nicht bestrafen“ (Nami hilft Teil 4), 16.12.
- QA studio_qa 20/22, 10-Punkte-Schnitt 8,1. 35,5 s, -14,8 LUFS. Weihnachtslook wie F25 v2 (Girlande, Kugeln 1-3, Schnee draußen, Weihnachtsmusik B).
- Neu: Warnleiter als Erklärwelt mit Match-Cut (Stufe bricht weg), Rückbezug Strumpf → Tausch, ernste Mimik nur über Regler (eyeExpr smug + Brauen/Ohren), Symbol der Stufe schwebt über Nami, wenn sie darauf sitzt.
- Runde 1: 12 Fehler (Arme über Gesichtern, zu kleine Grafiken, Strumpf wie Schal), Runde 2: 2, Runde 3: Erklär-Hintergrund zu dunkel (Helligkeit 85) → aufgehellt.
- Nie wieder: Arm-Ziel immer gegen BEIDE Gesichter prüfen (Nami und die Person selbst); Erklär-Hintergründe nicht dunkler als Helligkeit ~100.
- Bibliothek neu (p26_shots.ts): ladder()/stepIcon() Warnleiter, dogHead() Icon, sock() Nikolausstrumpf, cheese(), bone26(), growlLines(), phone26() mit Durchstreichen, cap(), foldArms().

## F27 „Betteln am Tisch“ (Nami hilft Teil 5), 16.12.
- QA studio_qa 20/22, 10-Punkte-Schnitt 8,2. 34,5 s, -15,0 LUFS. Weihnachtslook, Musik A. Zoom-Glue ab Anfang eingebaut (PUSH_FROM über die Automaten-Strecke).
- Neu: eine Metapher trägt die ganze Erklärung (Tisch = Spielautomat: leer, leer, Jackpot, Zähler), Match-Cut Braten → Automat, Zeilen → Balken (gleiche Anordnung), Partner-Pointe mit verschränkten Armen + Schweißtropfen.
- Runde 1: 9 Fehler (wieder Arme über Gesichtern, Grafiken zu klein, Knochen auf dem Kopf), Runde 2: 1 Untertitel-Höhe bei Pose-Wechsel.
- Nie wieder: Füttern/Reichen zu Nami → Arm HINTER Nami zeichnen, nur das Objekt vorn am Maul-Anker; Untertitel-Höhe bei Pose-Wechsel (Stehen→Liegen) für die höchste Pose wählen.
- Bibliothek neu (p27_shots.ts): slotMachine()/symb(), roast(), bite(), tableFront(), forkHand(), candle(), whine(), tear(), blanket(), warmBG(), puppy(), sit(); Sounds spin_ticks/whine (ep27_audio.py).

## F27 v2 „Betteln am Tisch“ (erste Folge im Upgrade-Standard), 16.12.
- Maurice ließ F27 nach dem Upgrade-Auftrag neu bauen (v1 in videos/27-nami-betteln/v1/). Gleiche Stimme, neues Bild. Eigene Note 8,6 (v1 8,2), studio_qa 19/22 (3 Prüfen-Punkte gewollt: durchgehende Leinwand, Schwenks, Nami-Schätzer).
- Neu: Welt „In Namis Kopf“ (Augen-Fenster, Belohnungs-Automat, Hoffnungs-Barometer, Tafel auf einer Leinwand), 6 gestaltete Übergänge, Drift-Kamera mit Parallax, 2 Rack-Focus, Staub/Lichtkegel/Kontaktschatten, Feder-Nachschwingen. Libraries flubber, bezier-easing, simplex-noise.
- QA: Runde 1 5 Fehler (Vordergrund quer über Figuren, Layout Barometer), Runde 2 5 Fehler (Aufblitzen beim Morph, leere Tafel, Iris-Punkt, Gedankenblase auf dem Ohr, Schrift mit Kontur).
- Nie wieder: Vordergrund-Elemente nur an den Bildrändern, nie quer durch; bei Überblendungen Figur und Objekt getrennte Deckkraft; Iris/Eintauchen-Punkt immer im Kontaktbogen auf die Pupille prüfen; dunkle Schrift auf hellen Flächen ohne Kontur.
- Offen: Menschen steif, Doppelbild beim Kamera-Schwenk unter den Tisch, Augen-Fenster klein.

## F28 „Lass mich schnüffeln“ (Upgrade-Standard, Weihnachtslook), 16.12.
- 33,8 s, studio_qa 18/22 (Prüfen-Punkte gewollt: weiche Übergänge, lange Leinwand-Einstellungen, Zoom-Through/Schwenk, Nami-Schätzer), eigene Note 8,3, -15,3 LUFS, Musik B. Neue Welt "snowstreet" (Schneegehweg, Häuser, Laternen, Lichterketten-Hecken) in worlds28.ts.
- Neu: Duft-Fäden morphen zur "Nasen-Zeitung", Nasen-Labor mit Punktwolke 300 Mio. vs 6 Mio. (Schwenk), Makro mit "Nasen-Feed"-Karten, Laune-Barometer + 14-Tage-Kalender (Duranton & Horowitz 2019), Timer-Ring "1 MIN" + durchgestrichenes "2 SEK", Leine rot straff → grün locker mit Feder, Handtuch-Suchspiel mit Zahnrädern und Einschlafen über down, Pointe Frau am Handy.
- Nie wieder: Leine und Hand IMMER hinter Nami zeichnen (Hand hinter ihr, nicht vor dem Gesicht); Duft-/Hinweis-Ringe an Zielen, zu denen Nami hinläuft, hinter Nami zeichnen; Cover-Bundle im Arbeitsordner bauen (Importe).
- Offen: Besitzer nur als Beine + Handschuh (kantiger Ärmel), Handtuch simpel, Gesicht beim Schwenk ~24 s kurz am Rand.

## F24 v4 „Silvester-Angst“ neu im Upgrade-Stil (Maurice 16.12. abends, für Do 17.12.)
- Gleiche Stimme, gleicher Ton, gleiche Schnittzeiten; Bild neu wie bei F27 v2: alte Einstellungen als v1_* in FX-Hülle (Drift + Mitfahren, Staub, unscharfer Vordergrund) + neue Kopf-Welt "Angst-Barometer" + 14 Übergänge. v3 in videos/24-nami-silvester/v3/, Vergleich qa_v4/vergleich_vorher_neu.mp4.
- Note 8,4 (v3 8,0), studio_qa 17/22 (v3 15/22).
- Nie wieder: EKG-Linie bei ruhigem Puls nie flach (≥ 1,4 Schläge/s im 0,7-s-Fenster); Streichel-Arm nie per langem IK über das Gesicht → Person + Arm hinter Nami zeichnen (Kopfposition vorab über Dummy-Canvas ermitteln).

## F25 v4 „Giftige Plätzchen“ neu im Upgrade-Stil (Maurice 16.12. spät: "dann die nächste folge")
- Gleiche Stimme/Ton/Untertitel/Schnitte, Bild wie F24 v4 (v1_* in FX-Hülle, Drift auch für 2D-Makros, Körper-Welt mit Vordergrund-Blutkörperchen, Rack-Focus im Hook, 14 Übergänge). v3 in videos/25-nami-plaetzchen/v3/, Vergleich qa_v4/. Note 8,5 (v3 8,2), studio_qa 19/22.
- Lehre: Puls-Karten immer ≥ 1,5 Schläge/s, sonst wirkt die Linie flach.
