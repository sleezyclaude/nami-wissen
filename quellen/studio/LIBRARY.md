# Nami Studio: Bibliothek (Stand 13.12.2026)

Alles hier ist wiederverwendbar und rückwärtskompatibel. Alte Folgen bauen weiter mit ihren eigenen Quellen.
Neue Folgen hängen die Dateien aus `studio/lib/` an (siehe README.md).

## Figur
| Baustein | Datei | Aufruf | Wofür |
|---|---|---|---|
| Nami (gesperrt) | `lib/dog.ts` | `drawMochi(pen, o)` | Design nie ändern. Neu nur Regler: `tailDrop` (+1 eingeklemmt, -1 hoch), `headY` (+1 Kopf sinkt, -1 Kinn hoch), `down` (15.12., Seitenansicht stand/walk/sneak 0→1 = Hinlegen als eine Bewegung, bei 1 deckungsgleich mit pose "lie", dann umschalten; rückwärts = Aufstehen). Identity-Check bleibt 0,000 % |
| Performance | `lib/perform.ts` | `PF_init(DUR, SH); PF_stress(WORDS); PF_apply(o, t, opt)` | Atmung, Lidschläge, Blicksprünge, Betonung, Nachschwingen |
| Kopf-Körper-Check | `lib/continuity.ts`, `identity/continuity/` | `CONT_check(o, t, label)` nach jedem Nami-Zeichnen; Rig-Test in identity_check.sh | Kopf nie vom Körper getrennt (Hals im Rig, Halstuch kein Ersatz) |
| Acting 2.0 | `lib/acting.ts` | `ACT_at(t, track, mouth)` → `{o, dx, dy, rot, emo}`, dann `PF_apply(o, t, ACT_pf(a))` | 12 Emotionen + neutral, weiche Übergänge (Ausholen, Wechsel-Blinzeln), eigene Bewegungsfigur je Emotion |

Emotionen: joy, surprise, fear, unsure, skeptic, curious, confused, sad, frustrated, proud, relief, playful.
Track-Beispiel: `[[0,"curious"],[1.2,"surprise"],[2.0,"fear",0.7],[3.4,"relief"]]` (dritte Zahl = Stärke 0-1).
Referenzblatt: `tests/acting_12_emotionen.png`. Zittern max. 5 Hz (Flacker-Regel).

## Licht und Farbe
| Baustein | Datei | Wofür |
|---|---|---|
| Looks | `lib/look.ts` | `LK_use("blueHour"|"coolDay"|"night"|"warm"|"alarm"|"science")`. Grading nur auf die Kulisse (`LK_set`), Nami über `LK_char` (Halo + Formlicht), `LK_contact`, `LK_finish` |
| blueHour v2 | | 13.12. heller/wärmer: Helligkeit 99, warme Töne 37 %, dunkel 15 % (vorher 82/6/25) |
| Subjekt-Ebene | Demo `set3()` | Bei Schärfentiefe bleibt die Vordergrund-Ebene ungegradet: warm und scharf vor kühlem, unscharfem Hintergrund |

## 3D-Welten (Cinematic World 2.0)
`lib/world3d.ts` (ES-Modul): `W_world(name, identität, build)`, `W_init(S)`, `W_render(name, cam, t, "all"|"bg"|"fg")`, `W_proj(cam, punkt)`.
Bausteine in `W`: toon, flat, glow, canvasTex, add (Ink-Outline normal/dünn/mikro für Makro), group (fg = Vordergrund), rbox, plane, cyl, sphere, torus, rigCoolWarm, practical, particles.

| Baustein | Aufruf | Wofür |
|---|---|---|
| Partikel | `W.particles(s, "dust"|"snow"|"rain"|"spark"|"petal"|"bokeh", box, n)` | Tiefe, Stimmung, alles deterministisch nach t |
| Physik | `PHYS_bounce`, `PHYS_arc`, `PHYS_pendulum`, `PHYS_spring` | Ball springt, Sprung, Lampe pendelt, Feder; geschlossene Formeln (jedes Frame einzeln renderbar) |
| Welt-Identität | `W_world("hallway", {bg, fog, note}, …)` | Jede Welt eigene Palette + Licht + Partikel |

Fertige Welten (Demo + F23): `tests/world/worlds.ts`
- **doorstep**: Haustür zur blauen Stunde, Messing-Klingel (makrotauglich), warmes Türglas, Schnee, Straßen-Bokeh, Paket, Fußspuren
- **hallway**: Flur aus Hundehöhe, Salbei-Wände, Pendellampe, blaues Türglas, Staub im Licht, roter Ball

## Kamera (`lib/camera.ts`)
`CAM_path` (Flug durch Raum, Spline), `CAM_push`, `CAM_dogEye` (0,38 m), `CAM_macro` (nah, fov 22-26, mit Hintergrund-Unschärfe), `CAM_handheld` (≤ 1 cm, lebendig), `CAM_shake` (Aufprall, 0,35 s), `CAM_follow`, `TIME_ramp` (Zeitlupe/Speed-Ramp).
Verboten: Dauer-Kreisen/Bögen (Maurice 12.12.).

## Übergänge (`lib/transitions.ts`)
| Übergang | Wann |
|---|---|
| `TR_matchCut` | Gleiche Form verbindet zwei Orte (Klingelring → Ring am Türglas, Knopf → Pupille, Teller → Napf) |
| `TR_zoomThrough` | Flug in ein Objekt hinein (Türglas, Schlüsselloch, Ohr) |
| `TR_iris` | Neue Welt öffnet sich aus einem Punkt |
| `TR_whip` | Schneller Ortswechsel in Erzählrichtung |
| `TR_flash` | Lichtblitz als Akzent |
Regel: Übergang max. 0,5 s und mit Bedeutung.

## Bildsprache-Muster (bewährt)
- Ursache als Makro, Wirkung in der Totale (Klingel-Makro → Paket vor der Tür)
- Ton sichtbar machen (Ringe aus der Quelle, die im nächsten Bild ankommen)
- Hundeperspektive für "die Welt ist groß" (Kamera 0,4 m, Blick leicht nach oben)
- Zeitlupe am Höhepunkt der Reaktion (Ball fliegt, 0,35x)
