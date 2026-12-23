# Stimme und Tempo

## Stimme
- Nami = ElevenLabs Voice **`XtxuRNfvtd45OyWcp5jr`** („Sarah – Storyteller“ in der Bibliothek), Modell **Eleven v4**, Zahlen ausschreiben, normale Schreibweise. Seit 29.11. abends; 30.11. Maurice: „perfekt“. Kindlich, perfektes Deutsch.
- Historie: Thorsten (Coqui) zu langweilig → Adrian Park fXs2CFyuBRKvePULIzOE (Erzähler, nicht mehr Standard) → Lumi → T0lRZymiZ9Xrs6qreoGz → XtxuRNfvtd45OyWcp5jr.
- Erzeugen: ElevenLabs-Connector `creative_generate_speech` (liefert Wortzeiten); Fallback: eingebauter Browser auf Maurices Rechner (elevenlabs.io eingeloggt). ElevenLabs Starter-Abo seit 02.12. (~5 $/Monat, 30.000 Zeichen). `ELEVENLABS_API_KEY` ist in der Cloud oft leer → Connector nutzen.
- Hörbare Emotion/Betonung erwünscht. Lautschrift für Namen im TTS (z. B. „Popai“), Untertitel mappen zurück.

## Tempo-Geschichte (wichtig, nicht wiederholen!)
- 05.12. „kaum Pausen, viel Bewegung“ (TEMPO ~1,18-1,22, GAP 0,06) → 09.12. Maurice: **Nami spricht schon fast zu schnell, nie schneller machen.**
- 10.12.: 173 WpM zu schnell, 156 WpM mit 0,6-s-Pausen zu langsam → Sweetspot ~163-165 WpM; F18 v3 (TEMPO 1,12 GAP 0,13 MAXP 0,12, ~153 WpM) „perfekt“.
- **Ab F23 gilt Pausen-Standard „Regie“ (Maurice 13.12. „nehm bitte a_regie“):** TEMPO **1,12**, MAXP **0,35**, gezielte Pausen: Hook 0,3-0,4 s, vor/nach Wende 0,6-0,8 s, vor Pointe 0,4 s, Loop 0 s. Prüfung `gaps.py voice.wav`: ≥ 15 Pausen ≥ 0,25 s, ≥ 1 Pause ≥ 0,5 s, keine > 1,0 s. Volltext `quellen/storytelling/PAUSEN_STANDARD.md`.

## Technik-Fallen
- Samplerate! 44,1-kHz-Stimme in 48-kHz-Mix ohne Resampling → 8,8 % zu schnell, Drift bis 4 s (F12 v6). Immer resample_poly.
- ElevenLabs-/Scribe-Wortzeiten liegen ~0,1-0,3 s zu spät und enthalten [Tags] → filtern, OFF abziehen, Zeilenschnitte auf echte Stillen schnappen.
- Pausen nur in echte Stille einfügen (sonst zerhackte Wörter).
- **Ton darf nie haken (22.12.2026, Maurice zu F35: „manchmal hackt der Ton“).** Ursache: Sätze wurden nach den Wortzeiten geschnitten, dadurch hing der erste Laut des nächsten Satzes (30-40 ms) am Satzende. Immer an der leisesten Stelle zwischen zwei Sätzen schneiden, weich ausblenden. Pflichtmessung vor Abgabe: keine kurzen Laute unter 60 ms, die allein in der Stille stehen. Endbegrenzer mit Vorausschau statt `alimiter` mit 2 ms, Musik nie plötzlich absenken. Skript: videos/35-nami-ohrenschuetzer/source/fixvoice.py + mix.py. **Ab F36 einfacher:** videos/36-nami-traum/source/voice.py schneidet direkt in den stillen Lücken (unter -58 dB). Die Wortzeiten stehen kostenlos im Ergebnis der Aufnahme (`creative_get_flow_run_status`, media.words).
- Mund aus echter Stimm-Lautstärke/Wortzeiten, nicht Sinus. Voiceover-Momente (Nami nicht im Bild) ohne Mund.

- **Anfang nie flüstern (22.12.2026, Maurice zu F34):** „der Anfang auch nicht flüstern, das hält keine Leute.“ Die ersten ~5 s immer mit voller, dringender Stimme. Leise nur später und sparsam, an der Wende.

- **ElevenLabs-Kosten (Maurice, 22.12.2026):** „nicht mit ElevenLabs, das kostet massiv Tokens“. Vor weiteren Erzeugungen kurz fragen und die Credits nennen; nur einzelne Sätze neu sprechen statt der ganzen Folge.
