# Nami Character Identity Lock (v1, 13.12.2026)

Gilt für jede Produktion. Namis **Design ist eingefroren**, nur ihre **Animation** darf besser werden.
Kanonische Quelle: `studio/lib/dog.ts` (identisch mit F19 bis F22, SHA-256 `ece8ef6a…`). Referenzblatt: `studio/identity/reference.png`.
Automatischer Check: `bash studio/identity/identity_check.sh [pfad/zu/dog.ts]` muss vor jedem Render "OK" melden (0,05 % Pixel-Toleranz).

## 1. Gesperrte Merkmale (dürfen sich nie ändern)

| Merkmal | Festgelegt |
|---|---|
| Art | Shiba Inu, weiblich ("sie"), erwachsen, kindlich-süße Proportionen |
| Fell | `#f59a45`, Schatten `#d9773a`, tief `#b45d26` |
| Urajiro (Creme-Maske, Brust, Beine innen, Schwanzspirale) | `#fff4e2`, Schatten `#efd8bd`; oranger Keil auf dem Nasenrücken |
| Augen | große runde Toon-Augen ohne Weiß: dunkler Grund, Iris `#6e3418` mit hellem Unterteil `#c4732f`, 1 großes + 2 kleine Glanzlichter, 2 Wimpern-Striche außen oben |
| Brauen | cremefarbene "Maro"-Ovale mit feinem Rand (Haupt-Schauspielwerkzeug) |
| Wangen | rosa Blush-Oval mit 3 kurzen Strichen |
| Nase / Mund | Nase `#2a1a24`, Mund innen `#5a1e28`, Zunge `#f27c86` |
| Ohren | **Bildlinkes Ohr steht, bildrechtes Ohr hat die geknickte Spitze** (Frontansicht). Innenohr `#f6c3a6`. Kein Strich über das Ohr. |
| Blume | pinke Blume `#ff6fa5` mit gelber Mitte `#ffd23f` **am bildlinken Ohr** (Frontansicht) |
| Halstuch | türkis `#1fb0a0` / `#14857a` mit weißem Pfotenabdruck |
| Schwanz | eingerollter Ringelschwanz mit Creme-Spirale |
| Haare | **keine** Haare/Büschel auf dem Kopf |
| Linie | Ink `#241726`, Grundbreite 11 Einheiten (Thick-thin), weiches Painted-Shading |
| Proportionen | Kopf ≈ 40 % der Sitzhöhe, Design-Raum 1000×1000, Pfoten auf y 975 |

## 2. Regeln für Animation und Inszenierung

1. Nur vorhandene Regler animieren (`DogOpts`: expr, eyeExpr, blink, look, lookY, brow, browTilt, tilt, sq, fold, ear, flap, tail, mouth, paw, pose …). Neue Regler dürfen dazukommen, müssen aber bei 0 das Referenzblatt pixelgleich lassen.
2. **Nie spiegeln (flip) bei Front- oder Liegeposen** (Blume und Knick-Ohr würden die Seite wechseln). Kamera spiegeln statt Figur. Flip nur für Profil-Gänge (walk/run/sneak).
3. Squash/Stretch höchstens ±0,15 (`sq`), Volumen bleibt erhalten. Ohren nie flacher als `ear -0.4`.
4. Lippensync aus der echten Stimm-Hüllkurve (mouthAt), Mund führt den Ton um 1 Frame.
5. Pfoten berühren beim Gehen den Boden (Foot-Lock), Beine in Laufrichtung, nie rückwärts.
6. Deko auf Nami (Krone, Brille, Mütze) immer an ihren Ankern (`head`, `face`, `earL`, `earR`, `nose`) befestigen.
7. **Licht darf Nami formen, aber nie umfärben:** Farb-Grading wirkt nur auf die Kulisse (`LK_set`). Nami bekommt nur Rück-Licht-Saum und Formlicht (`LK_char`). Keine Farbfilter, Sepia oder Entsättigung auf Nami, außer als erzählerisches Rückblende-Mittel für das ganze Bild.
8. Untertitel und Grafiken liegen nie auf Namis Gesicht oder Körper.
9. Nami ist kräftig orange vor kühlem Grund: Hintergründe in Türkis, Cyan, Blau, Abendblau planen.

## 3. Was als Identitätsverstoß gilt (sofort korrigieren)

Falsche Seite von Blume oder Knick-Ohr · andere Fell- oder Halstuchfarbe · Haare auf dem Kopf · Linien quer über Ohr oder Gesicht · verzerrte Proportionen außerhalb ±0,15 · Grading, das das Orange ins Braune, Rote oder Graue kippt · fremde Augenform (Weiß im Auge außer bei "shock").

## Kopf-Körper-Verbindung (ABSOLUTE REGEL, Maurice 13.12.2026)
Namis Kopf ist NIE vom Körper getrennt: kein Spalt, kein schwebender Kopf, in keiner Pose, Emotion, Neigung oder Kameraperspektive.
Das Halstuch ist KEIN Ersatz für Anatomie.
- **Befund 13.12.:** In der Frontansicht (Sitzen) hatte Nami seit jeher keinen Hals. Kopf und Körper waren nur über das Halstuch verbunden. Ohne Halstuch: 182 von 650 geprüften Fällen getrennt, mit Halstuch 22 sichtbare Lücken (vor allem Kopf gehoben + geneigt).
- **Behebung im Rig (dog.ts, sitFront):** durchgehendes Halsstück aus Fell HINTER dem Körper. Sein unteres Ende sitzt fest im Brustkorb, das obere folgt Kopfneigung und Kopfhöhe (gleicher Drehpunkt 600). Kopf heben ist auf 24 Einheiten begrenzt (senken 38). Design unverändert (Identity-Check 0,002 %).
- **Prüfung 1 (Rig):** `identity/continuity/` rendert 650 Fälle (Kopfhöhe × Neigung × Ausdruck, alle 13 Emotionen inkl. Übergang, Gehen/Rennen/Schleichen im Gangzyklus, Stehen/Liegen/Wackeln), je mit und ohne Halstuch. Silhouette wird um 3 px verkleinert (ein Konturstrich kann keine Verbindung vortäuschen) und muss EIN Stück sein. Läuft automatisch in `identity_check.sh`. Gegenprobe: alte dog.ts fällt mit 182 Fehlern durch.
- **Prüfung 2 (jedes gerenderte Frame):** `lib/continuity.ts` → `CONT_check(o, t, label)` nach jedem Nami-Zeichnen. QA-Lauf bei S=0,25 über alle Frames, Log nach `CONT_FAIL` durchsuchen. Null Toleranz: betroffenes Frame finden, Rig/Ebenen korrigieren, Sequenz neu rendern, komplett neu prüfen.
