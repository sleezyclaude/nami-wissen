# Pausen-Standard "Regie" (von Maurice am 13.12.2026 gewählt: "nehm bitte a_regie")
Gilt ab F23 für jede neue Folge. Referenz zum Anhören: sprachproben/A_regie.mp3 (gegen A_heute.mp3).

## Was sich im Ton-Schnitt ändert (assemble-Skript der Folge, z. B. videos/22-*/source/voice/assemble22.py)
- TEMPO bleibt 1,12 (Sprechtempo unverändert, Nami nie schneller).
- MAXP 0,20 → **0,35** (natürliche Pausen der Aufnahme bis 0,35 s behalten statt auf 0,20 kürzen).
- **Gezielte Pausen** aus Feld 8 der Skriptvorlage (nach atempo gemessen): Hook-Satz 0,3-0,4 s, vor/nach der Wende 0,6-0,8 s, vor der Pointe ("Ich sag ja nur") 0,4 s, Loop-Satz 0 s.
- Folge wird dadurch ca. 3-4 s länger. Kürzen nur über weniger Sätze, nie über Tempo oder Pausen.
- Technik-Vorlage: research/storytelling/tools/build.py (Funktion make + regie-Ziele).

## Prüfung vor Abgabe
`python3 research/storytelling/tools/gaps.py voice.wav` → Ziel: Pausen ≥ 0,25 s mind. 15 pro 35-40 s, mind. 1 Pause ≥ 0,5 s, keine Pause > 1,0 s.
