# Stimmanalyse (Phase 3), Stand 13.12.2026
**Ehrlich vorweg: Ich höre nicht. Ich messe.** Alle Werte stammen aus der Kette auf Maurices PC (Demucs trennt Stimme/Musik, WhisperX gibt Wortzeiten, Praat misst Tonhöhe F0 und Lautstärke). Aussagen zu Emotion sind GEDEUTET aus Tonhöhe, Tempo und Pausen. Das Emotionsmodell (SpeechBrain) lieferte Rauschen und ist abgeschaltet.

## Messwerte im Vergleich (GEMESSEN)
| Gruppe | WpM gesamt | WpM Sprechzeit | Satzpause Ø | Anteil ≥ 0,25 s | Tonhöhe-Spanne/Satz |
|---|---|---|---|---|---|
| Zack D. Films (EN) | 158-181 | 179-209 | 0,34-0,44 s | 100 % | 21-24 st |
| Kurzgesagt (EN) | 179-198 | 208-242 | 0,47-0,50 s | 100 % | 19-20 st |
| Rick's Clips (EN) | 196-218 | 201-225 | 0,16-0,21 s | 8-26 % | 19-20 st |
| True Story (EN) | 209-277 | 238-283 | 0,06-0,18 s | 0-33 % | 13-19 st |
| Axolotl-Sketch (EN) | 77 | 192 | 0,62 s | 77 % | 15 st |
| ARD/Rütter (DE) | 208-210 | 211-214 | 0,04-0,07 s | 0-8 % | 19 st |
| El Margo (DE) | 169 | 183 | 0,15 s (+gezielte 2 s) | 9 % | 12 st |
| **Nami F07-F20** | 146-209 | 154-217 | **0,04-0,13 s** | **3-9 %** | 15-18 st |

## Was die Zahlen sagen
1. **Pausen sind ein Stil, keine Pflicht.** Ehrliche Einschränkung: Auch ARD/Rütter (1,7 Mio.) und True Story (11 Mio.) pausieren kaum. Die Pausen allein erklären also keinen Erfolg (GEMESSEN). Aber: Wer ohne Pausen spricht, hat entweder ein bekanntes Gesicht (Rütter) oder Bilder, die jede Sekunde ein neues Ereignis zeigen (True Story 6 Schnitte/10 s). Nami hat 2-4 Schnitte/10 s und spricht trotzdem ohne Atem (GEDEUTET).
2. **Namis Sprechtempo ist normal, ihre Pausen sind es nicht.** Nami liegt mit ~200 WpM Sprechzeit im Bereich von Zack und Kurzgesagt. Der Unterschied liegt fast nur in den Satzpausen (GEMESSEN). Das erklärt Maurices Eindruck "fast zu schnell" und warum F17 mit gleichmäßigen 0,6-s-Pausen "zu langsam" wirkte: Gleichmäßige Pausen klingen nach Vorlesen, gezielte Pausen nach Erzählen (GEDEUTET).
3. **BELEGT:** Wörter nach einer stillen Pause bleiben besser im Gedächtnis (MacGregor, Corley & Donaldson 2010). In Hörtests wirkten Satzpausen um 0,6 s am natürlichsten, bei 0,075-0,15 s wirkte Sprache schneller (Liu u. a. 2022, Frontiers in Psychology; Englisch, vorgelesene Lehrtexte, also nur bedingt übertragbar).
4. **Tonhöhe:** Namis Spanne pro Satz (15-18 st) ist gut. Was fehlt, sind Sprünge an bestimmten Stellen: Rick +5 bis +9 st bei Figurenrufen, El Margo +6 st im Hook (GEMESSEN). Namis Hook liegt auf Grundtonhöhe (PC-Bericht hook_vs_rest).
5. **Satzende:** Profi-Erzähler fallen am Satzende deutlich ab (satzende_fall_st im PC-Bericht), was einen Punkt hörbar macht. Bei ElevenLabs-Stimmen ist das oft flacher (GEMESSEN bei Nami, Ursache GEDEUTET: TTS ohne Sinnbetonung).

## Stimmprofil-Vorschlag für Nami (GEDEUTET, wird mit Sprachproben getestet)
| Stelle | Tempo | Pause danach | Tonhöhe | Regie |
|---|---|---|---|---|
| Hook Satz 1 | normal | 0,3-0,4 s | +3 bis +5 st | überrascht, verschwörerisch |
| Ursache/Erklärung | normal-schnell | 0,15-0,25 s | Grundton | erzählend |
| Vor der Wende | langsamer | **0,6-1,0 s** | fällt ab | Spannung halten |
| Wende/Payoff | Kernwort langsam | 0,4 s | Kernwort betont | "Ich sag ja nur"-Ton |
| Schritte/Lösung | zügig, gleichmäßig | 0,2 s | Grundton | klar |
| Loop-Satz am Ende | normal | 0 s | offen (steigend) | führt in den Anfang |
Grenzen: Durchschnitt nie schneller als heute (Maurice 09.12.). Kürzen nur über weniger Sätze.

## Technik für Sprachproben
Pausen setzen wir nachträglich als Stille zwischen den Sätzen (bewährt: voice/addpause.py), so dass Stimme und Text identisch bleiben und nur die Pause variiert. Tonhöhe/Betonung lässt sich bei ElevenLabs v4 nur indirekt steuern (Satzzeichen, kurze Sätze, Audio-Tags), deshalb messen wir das Ergebnis, statt es zu behaupten.

## Ergebnis Sprachproben 13.12. (GEMESSEN, Details test_scripts.md)
Rohe Eleven-v4-Aufnahmen von Namis Stimme haben 19-24 Satzpausen ≥ 0,25 s. Nach unserem Schnittschritt (Pausen max. 0,20 s + atempo 1,12, wie assemble22.py) sind es 0. **Die fehlenden Pausen entstehen in unserer Produktion, nicht in der Stimme.** Regie-Fassung: gleiches Wort-Tempo, ~4 s länger, 16-20 Pausen ≥ 0,25 s.
Konsequenz (Vorschlag, nicht umgesetzt): MAXP von 0,20 auf ~0,35 s, plus gezielte 0,6-0,8-s-Pausen aus Feld 8 der Skriptvorlage; TEMPO 1,12 bleibt. Ob das besser hält, zeigt erst eine echte Folge.
