# Nami – Charakterblatt (Maskottchen des Kanals)

![Nami](nami_vorschau.jpg)

**Wer:** Nami, Shiba-Inu-Hündin, rot-sesam. Neugierig, verfressen, frech („Shibas fragen nicht. Shibas nehmen.“), aber immer zum Knuddeln. Sie ist in jeder Folge die Hauptfigur. Der Erzähler spricht über sie in der 3. Person.
**Herrchen:** Ben (Strichfigur im Hausstil, blauer Pulli, braune Haare; im Bademantel pink mit weißem Handtuch-Turban). Seine Jacke ist ein korallroter Hoodie.

## Feste Merkmale (nie ändern)
| Merkmal | Wert |
|---|---|
| Fell | `#f59a45`, Schatten `#d9773a`, tief `#b45d26` |
| Urajiro (Creme-Maske, Brust, Socken, Bauch, Ringelruten-Innenseite) | `#fff4e2`, Schatten `#efd8bd` |
| Erkennungszeichen 1 | **Pinke Blume am Ohr**: 5 Blütenblätter `#ff6fa5`, Mitte `#ffd23f` (Front links am Kopf, Seite am Ohr) |
| Erkennungszeichen 2 | **Türkises Halstuch** `#1fb0a0` (Schatten `#14857a`) mit weißem Pfotenabdruck |
| Augen | groß (Radius 34), warme braune Iris `#5a2e1e` mit Leuchten unten, ein großer und ein kleiner Glanzpunkt |
| Wangen | kräftige Röte `#ff7f9a` mit drei kleinen Strichen |
| „Maro“-Augenbrauen | zwei cremefarbene Ovale über den Augen |
| Kopf | etwas größer als der Körper (Front 1,12, Seite 1,1) für Kindchenschema |
| Rute | Ringelrute als Donut über der Hüfte |
| Outline | Pflaume `#241726`, dick-dünn |
| Bewegung | atmet ständig sichtbar (Brust hebt sich), leichtes Wiegen |

## Ausdrücke und Posen
Ausdrücke (`DogExpr` in dog.ts): happy, joy, innocent, sneaky, chew, guilty, sick, dizzy, shock, sniff, sleep, content.
Posen (`DogPose`): sit, walk, sneak, wobble, lie, lieSick, chewSlipper. Seitenansichten schauen nach rechts; für links spiegeln.

## Stimme und Ton
- Erzähler: ElevenLabs Stimme „Adrian Park“, Voice-ID `fXs2CFyuBRKvePULIzOE`, Modell **eleven_v4**, Deutsch.
- Audio-Tags sparsam: [whispering], [laughing], [serious], [chuckles].
- Nachbearbeitung: `voice/tighten.py 1.2` (Pausen kürzen, 1,2x Tempo), Ziel 75–85 s.
- „Shiba Inu“ normal schreiben, die Stimme spricht es richtig.

## Regeln für künftige Folgen
- Ein Thema, das Hundehalter wirklich betrifft, spannend erzählt (Hook in Satz 1), klare Lösung am Ende, Schluss mit süßem Gag.
- Nami überlebt immer, das Ende ist immer warm (goldenes Licht).
- Bunt: pinke/violette Himmel, gesättigte Farben, harte Schnitte mit Kamera-Punch, Whoosh auf jedem Schnitt.
- Keine Untertitel oder Text im Bild; Produkte zeigen Symbole statt Schrift.
- Qualität: Render mit 1,5x Supersampling (Kantenglättung), Encode BT.709 TV-Range (Schwarzwerte), siehe `mochi-project/scripts/encode.sh`.
- Zeichencode: `mochi-project/src/videos/mochi/dog.ts`. Werte hier und dort synchron halten.
