# Nami als Thumbnail-Marke: Stil- und Formatentwurf (v0, 13.12.2026, zur Freigabe)

## 1. Identität (aus studio/IDENTITY_LOCK.md, gilt ohne Ausnahme)
- Nami wird **immer aus `studio/lib/dog.ts` gerendert**, nie per KI-Bildgenerator gezeichnet. `identity_check.sh` muss OK sein.
- Fest: Fell `#f59a45`, Urajiro-Maske `#fff4e2`, Toon-Augen mit Glanzlichtern und Wimpern, Maro-Brauen, Blush mit 3 Strichen, bildlinkes Ohr steht, bildrechtes geknickt, Blume am bildlinken Ohr, türkises Halstuch mit Pfote, keine Haare, Ink-Linie `#241726`, Kopf nie vom Körper getrennt.
- Frontposen nie spiegeln. Licht formt Nami, färbt sie nie um.
- Neu für Thumbnails (Maurice hat 3/4-Ansicht, Nahaufnahme, neue Ausdrücke erlaubt): als **neue Regler** in einer Kopie von dog.ts (`research/thumbnails/source/`), bei 0 pixelgleich, Abgleich gegen reference.png dokumentiert, erst nach Freigabe zurück ins Studio.

## 2. Was Nami schon kann (vorhanden in dog.ts/acting.ts)
Ausdrücke: joy, happy, content, shock, wow (Sternchen-Augen), huh, think, guilty, sneaky, smug, innocent, sick, dizzy, scream, sleep, bark; Regler für Brauen, Neigung, Ohren, Blick, Zunge, Tränen (wet), Zittern. Posen: sitzen frontal, stehen, liegen, gehen/rennen/schleichen im Profil. Rückansicht nur als Skizze.

Fehlt für starke Thumbnails: (a) **extreme Nahaufnahme** mit sauberer Linie bei 4K (Linienbreite skaliert mit), (b) **3/4-Kopf**, (c) Pfoten vor dem Gesicht ("oh nein"), (d) Sprung-/Erschrecken-Körperpose frontal, (e) Blick klar auf ein Objekt im Bild statt in die Kamera.

## 3. Marken-Konstanten (gleich in jedem Cover)
- Nami-Orange vor **kühlem** Grund (Türkis, Blau, Abendblau, Nacht). Kein Strahlen-Muster mehr als Standard.
- Eine Schrift (Fredoka Bold oder Inter ExtraBold wie Untertitel), max. 1-3 Wörter, weiß mit dunkler Kontur, 1 Wort gelb `#FFD23F`.
- Kleine Blume 🌸 als Markenzeichen unten links (wie Jaidens Avatar), statt Serien-Tag.
- Kein Sticker-Rand, kein Leuchtrand um Nami. Echter Schatten, Bodenkontakt, gemeinsames Licht mit der Szene.

## 4. Variablen (wechseln jedes Mal, damit das Raster nicht gleich aussieht)
Kamerawinkel · Bildausschnitt (Nahaufnahme ↔ Totale) · Pose · Ausdruck · Ort · Farbstimmung innerhalb der kühlen Palette.

## 5. Formate (aus der Recherche verfeinert)
| Format | Bildidee | Psychologie | Passt zu | Vorbild |
|---|---|---|---|---|
| **A "Ertappt"** – Emotion + Auslöser | Nami-Nahaufnahme mit starker Emotion, der Auslöser groß und klar daneben/davor | Gesicht + Grund = sofort verstanden, Frage "warum reagiert sie so?" | Fakten-Folgen (Wörter, Gemein, Eifersucht) | Jaiden #58, Odd1sOut #40 |
| **B "Hundeperspektive"** – Größenkontrast | Kamera auf Namis Augenhöhe, Mensch/Tür/Bett riesig, Nami klein aber hell | Musterbruch, Empathie | Alleinbleiben, Besuch, Fußende | Kurzgesagt #5, Veritasium #21 |
| **C "Eingefrorener Moment"** – kurz davor | Sekunde vor dem Ereignis: Nami in der Luft vor dem Besucher, Leine reißt gleich, Wurst auf dem Weg | "Was passiert gleich?" | Problem-Lösung | MrBeast #16, Mark Rober #34 |
| **D "Falsch / Richtig"** – Split | links typischer Fehler (rot getönt), rechts Lösung (türkis), Nami auf beiden Seiten mit gegensätzlicher Emotion | Vergleich, Lerngewinn | Problem-Lösung (Leine, Betteln) | MrBeast $1 vs $1B, Veritasium #24 |
| **E "Das Rätselobjekt"** | ein ungewöhnliches Objekt groß, Nami schaut es an (Blickführung), 0-2 Wörter | Informationslücke | Fakten mit Wow (Uhrzeit riechen, Krebs riechen) | Veritasium #22, Kurzgesagt #4 |
| **F "Gefahr"** | konkrete Gefahr sichtbar (Giftköder, Rakete, Schokolade), Nami ahnungslos oder erschrocken, Warnfarbe nur am Objekt | Verlustangst | Sicherheits-Folgen (Silvester, Plätzchen) | Kurzgesagt #2, Mark Rober #34 |
| **G "Die Zahl"** | eine große Zahl als einziger Text + Nami-Reaktion | Zahl = konkreter Fakt, Wunsch nach Auflösung | 23× wach, 89 Wörter, 29 Jahre | MrBeast "DAY 6" |
| **H "Nacht"** | blaue Stunde, warmer Lichtkegel auf Nami (F11-Look, unser bester Wert) | Stimmung hebt sich im hellen Feed ab | Schlaf-/Nachtthemen | Simon's Cat #49 |

Jedes Video bekommt Entwürfe aus **mindestens drei verschiedenen Formaten** (nicht drei Farbvarianten).

## 6. Kompositionsregeln
- 1 Hauptmotiv, max. 3-4 Elemente. Hauptmotiv ≥ 35 % der Fläche **im 3:4-Ausschnitt** (y 285-1635 von 1080×1920).
- Namis Gesicht ≥ 12 % der Bildbreite im kleinsten Test noch erkennbar (≈ 13 px bei 108 px Breite).
- Text oben in y 330-600, max. 780 px breit; nie über Namis Gesicht oder Körper; nie Titel wiederholen.
- Hintergrund: echter Ort mit Tiefe (Vorder-/Mittel-/Hintergrund), weich unscharf, 1 Lichtquelle passend zu Nami.
- Graustufen-Test bestehen: Nami hebt sich ohne Farbe vom Grund ab.
- Ehrlichkeit: Jedes Element kommt im Video vor.

## 7. Abnahme je Entwurf
10 Fragen aus Maurices Phase 10 + 8 Kriterien (Aufmerksamkeit, Neugier, Emotion, Verständlichkeit, Wiedererkennung, Komposition, Lesbarkeit, Inhaltstreue) je 1-10 mit Begründung, protokolliert in thumbnail_tests.md. Interne Punkte ≠ echte CTR.

## 8. Erkenntnisse aus dem Pilot (13.12.2026)
- **Knick-Ohr bleibt im Standbild immer geknickt (`fold: 0`).** In Ausdrücken mit `fold: 1` verschwindet die Knick-Spitze, das ist im Video ein kurzes Zucken, im Standbild aber ein Identitätsverlust.
- **Auf 70-108 px Breite sind nur 5 Ausdrücke sicher lesbar:** Freude (Lachaugen), Staunen (Sternchen), Schreck (weiße Augen), Angst, Traurig mit Glanz. Neugier, Nachdenken, Skepsis, Schuld und Stolz verschwimmen → für Cover nur mit Körpersprache/Kontext oder sehr groß. Bogen: `nami_ausdruecke/`.
- Gesichter, die größer als ca. 40 % der Bildbreite sind, gewinnen den Kleintest klar (F08, F11 Variante B).
- Linien (Leine, Arme) nie quer über Namis Gesicht: Leine am Halstuch einhängen (Anker `collar` + Versatz), von hinten/seitlich führen.
- Bei Begegnungen muss die Blickrichtung zum Auslöser zeigen (F10 R2 bellte ins Leere).
- Schwarzer/fast schwarzer Rahmen (F15 Schlüsselloch) sticht im hellen wie dunklen Raster am meisten heraus.
- Baukasten: `source/kit.ts` (Hintergrund, Schatten, Hände, Tür, Leine, Titel, Marken-Blume), Runden `source/r1.ts`-`r3.ts`, Render `source/render_many.cjs` (S=2 → 2160×3840).

## 9. STANDARD FÜR NEUE FOLGEN (ab Montag, 15.12.2026; Maurice 13.12.)
Entscheidung Maurice: Die ersten 20 Folgen bleiben unverändert. Dieser Aufbau gilt nur für neue Folgen. Der filmische 3D-Look wird erst eingebaut, wenn der neue Video-Standard steht (Studio-Thread); bis dahin ist der Pilot (videos/F07-F15) nur Lernmaterial, kein Liefer-Look.

**Ablauf pro Folge (Cover entsteht zusammen mit dem Shot-Plan, nicht danach):**
1. Kernfrage der Folge in einem Satz: Welche *eine* Frage soll der Zuschauer im Kopf haben? Das Cover zeigt die Situation, die diese Frage auslöst.
2. Mindestens 3 Konzepte aus verschiedenen Formaten (Abschnitt 5: Ertappt, Hundeperspektive, Eingefrorener Moment, Falsch/Richtig, Rätselobjekt, Gefahr, Zahl, Nacht).
3. Bauen mit Nami aus dem aktuellen Studio-dog.ts (nie KI-gezeichnet), im Look des Videos (3D-Kulisse, gleiches Licht, Bodenkontakt, kein Sticker-Rand).
4. Regeln: 1 Hauptmotiv, max. 3-4 Elemente; Text 0-2 Wörter, nie Titel wiederholen, nur in y 330-600, max. 780 px breit; Namis Gesicht groß (ideal > 40 % Bildbreite bei Nahaufnahmen); nur die 5 klein lesbaren Ausdrücke als Hauptemotion (Freude, Staunen, Schreck, Angst, Traurig); Knick-Ohr fold 0; nichts quer über Namis Gesicht; Blickrichtung zum Auslöser; kühler Grund, Nami warm; kleine Marken-Blume unten links.
5. Prüfen: `python3 -I tools/thumb_check.py bogen.jpg A.png B.png C.png --grid <letzte 4 Cover>` → 108-px-Test, Graustufen, Salienz, Raster. Schwächen beheben, mind. 2 Runden.
6. Bewerten: 8 Kriterien (1-10) + 10 Abnahmefragen, Eintrag in thumbnail_tests.md.
7. Ehrlichkeit: Jedes Element kommt im Video vor. Ideal: Cover = erstes Videobild (wie F11), dann stimmen Feed und Raster überein.
8. Liefern: 2160×3840 (YouTube Shorts) + 1080×1920 (Instagram/TikTok), Ablage `videos/<folge>/thumbnails/`, Begründung in 3 Sätzen.
9. Messen (nur Beobachtung): Kanalseiten- und Such-CTR nach 14 Tagen aus YouTube Studio (Erweiterter Modus) in thumbnail_tests.md; unter 1.000 Impressionen nicht belastbar.

**Wichtig zur Einordnung:** 95 % der YouTube-Aufrufe kommen aus dem Shorts-Feed ohne Thumbnail. Das Cover wirkt auf Kanalseite, Suche und Profilraster (Follower-Entscheidung). Die gleichen Regeln gelten deshalb genauso für das erste Videobild (0,0 s).
