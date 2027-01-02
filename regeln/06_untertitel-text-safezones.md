# Untertitel, Text, Safe-Zones

## Untertitel (aktueller Stil seit 12.12., Maurice „ja sehr gut“)
- **Ohne Kasten**, max. 2 Wörter / ≤ 14 Zeichen, Inter ExtraBold 116, weiß mit dunkler Kontur #261724 + weicher Schatten, aktives Wort gelb #FFD23F.
- Band **y 1000-1250**, pro Einstellung per `SHOTY` platziert. **Wenn Nami spricht, steht sie mittig und ganz im Bild; Untertitel weichen über ihren Kopf aus (y 650-900).** Nie Nami nach unten schieben, um das Band freizuhalten (15.12.).
- **20.12.2026 (Maurice, F31): Auch beim Erklären (Kopf-Welt, Grafiken) sitzt/steht Nami mittig und ganz im Bild, nie unten in der Ecke angeschnitten** (das „Hereinspähen“ von unten rechts per peekN in F31 war ihm zu weit unten). Grafiken über bzw. neben ihr anordnen, Untertitel per SHOTY in die freie Fläche darüber. Vorlage: `midN()` in F31 `source/p31.ts`.
- **20.12.2026 (Maurice): Keine Quellen-Zeile im Video** (blockiert die Plattform-Beschreibung unten), Quellen nur in der Beschreibung.
- Nie über Nami (auch nicht Körper/Brust/Mund), Menschen oder Grafiken; nie über einen Schnitt (`CUTS`), enden max. 0,2 s nach dem Wort. Gesprochene Zahlen, die groß im Bild stehen, per `SKIPW` (mit „;“ trennen) aus dem Untertitel nehmen.
- Code: `code/vorlage-f28/captions.py` (Aufruf siehe README dort).
- Historie: gelbe Wort-Untertitel (27.11.) → weißer Kasten mit pinkem Wort (10.12., „B Kasten“) → ohne Kasten (12.12.).

## Text im Bild
- **Oben kein Text und keine Emojis** (10.12.). Kein doppelter Text oben/unten, keine Pille mit demselben Text wie der Untertitel, keine Namensschilder, die den gesprochenen Namen wiederholen.
- Nur Fassung MIT Untertiteln liefern (seit 04.12.).

## Safe-Zones (Pflicht seit 06.12., Anlass F15-Flop: Hook-Text lief aus dem Bild)
- Jede Textzeile max. **780 px** breit inkl. Kontur (x 150-930). Titel/Hook auf Covern nur y 330-600. Nichts Wichtiges bei **y < 285** (IG-4:5-Feed, App-Leiste).
- Rechts **x > 930, y 1000-1700**: Like/Kommentar-Leiste, frei halten. Unten y > 1560: Caption/Kontoname.
- IG-Meta-Zonen (IG-Skill): oben 14 %, unten 35 % (ab y 1248), Seiten 6 %.
- Text ohne Szenen-Zoom zeichnen (setTransform) oder 8 % Reserve. Wichtige Elemente ≥ 60 px vom Rand.
- Sprechblasen nie in die Titelzone (y < 450). Kronen/Deko nie in die Titelzone.
- Prüfen vor jeder Abgabe: Kontaktbogen mit Zonen-Overlay (`zones.py`), IG-Skill `reel.py zones`, besonders 0-2 s.
