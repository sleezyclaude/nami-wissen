# Werkzeuge für die Thumbnail-Produktion (Phase 8, 13.12.2026)

Grundsatz: Wir haben schon die wichtigste Maschine, eine eigene Vektor-Pipeline (dog.ts + Canvas/three.js), die Nami pixelgenau und in jeder Auflösung rendert. Neue Abhängigkeiten nur, wenn sie eine Lücke schließen.

## Vorhanden (Cloud-Container)
| Werkzeug | Nutzen | Status |
|---|---|---|
| dog.ts / toon.ts / thumbs.ts (Node + Canvas) | Nami + Layout, beliebige Größe (2160×3840 ohne Hochskalieren) | im Einsatz |
| studio/lib (look.ts Licht, world3d.ts/three.js, ground.ts Schatten, camera.ts) | filmische Kulissen, Bodenkontakt, gemeinsames Licht | im Einsatz (Studio-Thread) |
| Python 3 + Pillow 13 + numpy 2.5 | Größentests, Kontaktbögen, Kontrast, einfache Salienz | vorhanden |
| ImageMagick, ffmpeg | Format/Komprimierung, Frames | vorhanden |
| identity_check.sh | Identity Lock | vorhanden |
| zones.py | Plattform-Sicherheitszonen | vorhanden |
| claude-video-vision (watch.sh) | Videoprüfung (für das erste Videobild) | vorhanden |
| ElevenLabs-Connector: creative_generate_image / edit_image | Hintergrund-Platten, Requisiten | vorhanden, **kostet Credits**, Nami nie damit erzeugen (Identitätsdrift) |
| Blender 5.3 auf Maurices PC | fotorealistische Kulissen | **nicht nutzen** (anderer Thread, GPU frei lassen) |

## Geprüfte Zusatz-Werkzeuge (nur bei Bedarf installieren)
| Werkzeug | Zweck | Lizenz | Stand | Kosten | Urteil |
|---|---|---|---|---|---|
| opencv-python-headless 5.1 | Saliency (Spectral Residual, Fine Grained), Kanten, Kontrast | Apache-2.0 | aktuell | 0 € | **Empfohlen, falls numpy-Eigenbau nicht reicht**; seriöse Quelle (OpenCV) |
| scikit-image 0.26 | Bildmetriken, Farbräume | BSD | aktuell | 0 € | optional |
| colour-science 0.4.7 | Farbabstände (Delta E), WCAG-Kontrast | BSD-3 | aktuell | 0 € | optional, für Kontrastprüfung Text/Grund |
| DeepGaze (matthias-k/DeepGaze) / TranSalNet | gelernte Blickvorhersage (wohin schaut das Auge zuerst) | Forschungscode, Lizenz vor Einsatz prüfen; braucht PyTorch + Gewichte (100+ MB) | 2021-2023 | 0 € | **Später evaluieren**: aussagekräftiger als Spectral Residual, aber schwer; nur wenn Maurice es will |
| rembg 2.0 | Freistellen (für Fotos) | MIT | aktuell | 0 € | nicht nötig, Nami ist ohnehin Vektor |
| Real-ESRGAN (realesrgan 0.3) | Hochskalieren/Schärfen | BSD-3 | PyPI-Paket von 2022, alt | 0 € | nicht nötig (wir rendern nativ in 4K) |
| open-clip-torch 4.3 | KI-Ähnlichkeit/Ästhetik-Score | MIT | aktuell | 0 € | nicht nötig; Ästhetik-Scores sagen nichts über CTR |
| Kommerzielle "CTR-Vorhersage"-Dienste (vidIQ, TubeBuddy, ThumbnailTest u. a.) | Score/Vergleich | proprietär | | Abo | **nicht empfohlen**: Scores sind Modelle, keine echte CTR; Daten verlassen das Projekt |
| YouTube "Testen und vergleichen" | echter A/B-Test | YouTube | Long-Form ja; Shorts unklar/nicht verfügbar | 0 € | beim nächsten Upload im Studio prüfen |

Nicht geprüft/abgelehnt: fremde Skills/MCPs für Thumbnails (Master-Direktive: erst prüfen); keine Installation ohne Bedarf.

## Eigenbau (geplant, Schritt 1 im Produktionsplan)
`research/thumbnails/tools/thumb_check.py` (nur Pillow + numpy):
1. Vergleichsbogen: Varianten nebeneinander in 3 Größen (Original 1080×1920, Desktop-Raster ≈ 210 px breit, Handy ≈ 108 px) + 3:4-Ausschnitt.
2. Graustufen-Version (Kontrast ohne Farbe).
3. Salienz-Karte nach Spectral Residual (Hou & Zhang 2007) als Heatmap: Liegt der heißeste Punkt auf Namis Gesicht/dem Hauptmotiv?
4. Kennzahlen: Luminanz-Kontrast Motiv vs Grund, Anteil Hauptmotiv im 3:4-Ausschnitt, Textbreite in der Zone, Anzahl unterscheidbarer Farbflächen (Unruhe-Maß).
5. Raster-Simulation: neues Cover zwischen den anderen Nami-Covern und fremden Thumbnails (sticht es heraus?).
