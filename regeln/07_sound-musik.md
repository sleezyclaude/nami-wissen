# Sound und Musik

## Hintergrund-Musik (seit 12.12. in JEDEM Video, wir mischen selbst)
- **A1 und A4** (ElevenLabs Music v2.5, Flow sgm1w1DNuAomi7XnaSA3), beide **100 BPM** (Schlag 0,6 s, Takt 2,4 s). Dateien `sound/hintergrund-proben/` (original_A1/A4.mp3, beats.json). A1 loopt nahtlos; A4 steigt an → beim Loop crossfaden.
- Weihnachtsfolgen: `sound/weihnachten/weihnacht_leicht_A.mp3` / `_B.mp3` ab 0:00, ~−33,5 LUFS.
- Wechsel alle ZWEI Folgen (A1, A1, A4, A4 …), damit jeder Look beide Tracks bekommt.
- Mix: Stimme ~−16 LUFS, Musik ~20 dB darunter (~−36 LUFS), Dip an der Wende. Endlautheit **−15 ± 1 LUFS, True Peak ≤ −1 dB**.
- **Schnitte auf den Beat** (Maurice): Bildschnitte aufs 0,6-s-Raster, Musik so versetzen, dass ein Schlag auf 0,0 s fällt; Zeilenpausen schon beim Stimmen-Bau aufs Raster legen.
- Früher (bis 11.12.): Musik legte Maurice selbst in TikTok an (Trend-Sound); bei Wissensvideos instrumentale Sounds, damit Namis Stimme vorne bleibt.

## Effekte
- **Kein Woosh** (03.12., nervig). Bildwechsel still oder leiser „Tupf“ (tief, weich) / Marimba / heller „pling“ auf Kapitel-Schnitten. Schnitt-Ton hell, leicht, satisfying, nicht basslastig/laut.
- **Keine Grillen/Dauer-Ambience** (03.12.). Schneesturm-Wind leise.
- Jede Handlung mit eigenem Geräusch. Laufgeräusche = echte Pfotenschritte (ElevenLabs SFX, `paw_pool`). Bellen nicht synthetisch, sondern ElevenLabs SFX (eleven_text_to_sound_v3).
- Packende Sounds, aber nicht laut.

## Earshot (seit 01.01.2027, Maurice: „ganz wichtig für die Sounds“)
- Werkzeug `Leonxlnx/earshot` (MIT): 922 Geräusche, die realistischen nach gemeinfreien Aufnahmen. Einrichten, Aufruf und Grenzen: `/mnt/project-files/skills/earshot/NAMI.md`, Baustein `studio/sound/earshot_sfx.py` (Kopie in `code/`).
- Für Schritte im Schnee, Türen, Auto, Knallen in der Ferne, Kamera, Keuchen und Kauen zuerst Earshot nehmen statt Rauschen und Sinustöne. Hundepfoten und Hundehecheln hat es nicht.
- Hörprobe F49 (vorher/nachher) liegt in `studio/sound/hoerprobe-f49/`. **01.01.2027 Maurice: ab den nächsten zu produzierenden Folgen Standard.** Die Geräusche dürfen nicht lauter werden oder zu laut sein, sie sollen das Video begleiten und interessanter machen. Technisch: `begleiten()` in mix.py hält sie 19,7 dB (Einzelmoment 9 dB) unter der Stimme. Vor der Abgabe jedes neue Geräusch mit `earshot match` prüfen. Alte Folgen bleiben, wie sie sind.
- Kein Woosh und keine Dauer-Ambience gelten weiter.
