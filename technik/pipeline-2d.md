# 2D-Produktionspipeline (Cloud)

## Aufbau einer Folge (Stand F27/F28)
- Arbeitsordner `/root/namiNN` (flüchtig!) → Quellen IMMER nach `videos/NN/source/` sichern (README mit Bauanleitung).
- Szene = TypeScript, zusammengesetzt aus Kopf `scene12.ts` Z.1-368 + `p_help/p_scenes/p_v7h/p_people` + `pNN_head` + `tr.ts` + `fx2d.ts` + Shot-Dateien → esbuild-Bundle. Nami = `studio/lib/dog.ts`. Welten mit three.js (`world3d.ts`, `worldsNN.ts`) als Kulisse, Nami 2D darüber (siehe `quellen/…`/Pipeline-3D-Hybrid unten).
- Render: `node render.cjs <out> 2 <w> 4 [frames.json]` (Playwright, 4 Worker, S=2 = 2160×3840 PNG; überspringt vorhandene PNG → vor Teil-Neurender löschen). ~2 s/Frame/Worker mit WebGL.
- Encode: ffmpeg lanczos auf 1080×1920, 30 fps, BT.709 getaggt (sonst falsche Schwarzwerte).
- Stimme: `build_voice.py` (Pausen-Standard), Wortzeiten vom ElevenLabs-Connector. Audio: `audio/epNN_audio.py` (Musik, SFX, Limiter). Untertitel: `captions.py` (SHOTY, CUTS, SKIPW) → ASS → einbrennen.
- Cover: `thumbkit.ts` + `coverNN.ts` → `cover.cjs`.
- Vorlage: `code/vorlage-f28/` (README mit exakten Aufrufen).

## Setup in neuem Container
`mkdir ~/tools && cd ~/tools && npm i esbuild playwright @fontsource/fredoka @fontsource/inter three@0.170 flubber bezier-easing simplex-noise` · `pip install soundfile numpy scipy pillow` · Chromium liegt in `/opt/pw-browsers` (nicht `playwright install`). WebGL2 headless: `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.

## Bekannte Fallstricke
- Nach Code-Änderungen esbuild neu bauen. `g.filter=blur` pro Aufruf ist extrem langsam → Offscreen-Ebene einmal blurren.
- world3d `W_render` setzt mesh.visible pro Ebene neu → Sichtbarkeit nur über Gruppen. Erster fg-Pass einer frischen Seite ist leer → verworfener Warm-up-Frame.
- WebGL-Textur bei Größenänderung der Nami-Leinwand neu anlegen (Geister-Kopien).
- studio_qa zählt Feuerwerksblitze als Schnitte.
- Überlappende Formen nur als ganze Ebene ausblenden. Helfer setzen globalAlpha selbst → Alpha als Parameter.
- Samplerate 48 kHz, Wortzeiten-Versatz (siehe Stimme).
- Alte Remotion/three.js-Pipeline (F01-F05, `videos/mochi-project/`) ist überholt: concurrency>1 gab kaputte Frames, Flackern durch Textur-Stufen.

## 3D-Kulisse in 2D-Folgen (three.js, seit F20)
- MeshToonMaterial + Inverted-Hull-Outlines, proj() Welt→Bildpunkt, Nami-Größe = ppm·0,85. Nami nie als festes Overlay: steht auf dem 3D-Boden und wandert mit der Kamera (closeCam). Nacht-Look: Emissive-Fenster, Glow-Sprites, warme PointLights, nightGrade().

## 16:9 / Querformat (Test 19.12.2026)
- Geht mit der bestehenden Pipeline ("breite Bühne"): Design-Raum bleibt 1080×1920, pro Einstellung ein 16:9-Fenster (VIEWS: Mitte x/y + Höhe), `VT(g,S)` statt `setTransform(S…)`, Buffer 1920×1080·S.
- three.js-Welten: `CAM.setViewOffset(1080,1920, VX0,VY0,VW,VH)`, `W_proj` rechnet zurück in Design-Koordinaten → 3D-Kulissen funktionieren sofort breit.
- 2D-Kulissen, die nur 0..1080 zeichnen, müssen breiter gebaut werden (sonst leere Ränder). Untertitel unten mittig (y 990, Inter 72).
- Render 0,29 s/Bild (S=2, 4 Worker) → 6 Min. ≈ 1 Std. Code + Bauanleitung: Projektordner `videos/test-16x9/`.
