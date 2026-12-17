# analytics_memory.md – Nami Multi-Channel Analytics & Growth

Gedächtnis des Analytics-Agenten für **YouTube, TikTok, Instagram, Facebook**. Wird bei jedem Update ergänzt, nie gekürzt.
Dashboard: https://claude.ai/artifact/Ku4EBpRru55zKM7Z7hU8Gc · Rohdaten: /mnt/project-files/analytics/growth/ (videos.csv, kanaele.csv, learnings.json, nextmoves.json)

## 0. Regeln für Updates
1. Nur lesen, nie etwas an Posts, Einstellungen oder Accounts ändern.
2. Alte Videos nie löschen oder überschreiben: bestehende Zeile mit neuem Wert + neuem `stand` aktualisieren, neue Videos anhängen. Vor jedem Update Sicherung `videos_vor_<datum>.csv`.
3. Performance-Faktor = Aufrufe ÷ **Median** der Aufrufe aller Videos derselben Plattform (ohne beworbene). Winner ≥ 1,5 · Solide 0,7–1,49 · Underperformer < 0,7. Videos < 48 h = „neu“, nicht abschließend bewerten (nie nach 2 h urteilen).
4. Nach jedem Update: Learning Log prüfen (bestätigt / widerlegt / neu) und Next Moves erneuern.

## 1. Kanal-Stand
| Plattform | Follower | Stand | Median-Aufrufe pro Video |
|---|---|---|---|
| YouTube | 433 (vorher 410 am 2026-12-15 22:30) | 2026-12-17 00:35 | 3.248 |
| TikTok | 71 (vorher 65 am 2026-12-05) | 2026-12-17 00:35 | 642 |
| Instagram | 95 (vorher 83 am 2026-12-15 22:30) | 2026-12-17 00:35 | 1.324 |
| Facebook | 4 (vorher 2 am 2026-12-09) | 2026-12-16 22:16 | 210 |

## 2. Video-Datenbank
Spalten: Folge · Titel · Format · Plattform · Datum · Aufrufe · Faktor · Status · Abos/Follower · Likes · Komm. · Shares · Ø Sek. · Watchtime h · YT bleiben % · YT CTR % · Stand

| Folge | Titel | Format | Plattform | Datum | Aufrufe | Faktor | Status | Abos | Likes | Komm. | Shares | Ø Sek. | Watch h | bleiben % | CTR % | Stand |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 | Kaugummi | Fakt | YouTube | 2026-11-29 | 1090 | 0,34 | Underperformer | 1 | 25 | 2 | 0 | 42 | 7.7 | 57.0 | 5.7 | 2026-12-17 00:35 |
| F01 | Kaugummi | Fakt | TikTok | 2026-11-28 | 285 | 0,44 | Underperformer | 0 | 8 | – | – | 10.52 | – | – | – | 2026-12-16 22:16 |
| F01 | Kaugummi | Fakt | Instagram | – | 162 | 0,12 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F02 | Shiba fast ausgestorben | Geschichte | YouTube | 2026-11-30 | 1458 | 0,45 | Underperformer | 4 | 32 | 1 | 1 | 27 | 6.0 | 47.7 | 1.1 | 2026-12-17 00:35 |
| F02 | Shiba fast ausgestorben | Geschichte | TikTok | 2026-11-28 | 4000 | 6,23 | Winner (beworben) | 1 | – | – | – | 1.67 | – | – | – | 2026-12-16 22:16 |
| F02 | Shiba fast ausgestorben | Geschichte | Instagram | – | 488 | 0,37 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F03 | Kopf schief | Fakt | YouTube | 2026-11-30 | 1986 | 0,61 | Underperformer | 8 | 44 | 0 | 2 | 30 | 10.9 | 58.4 | 0.8 | 2026-12-17 00:35 |
| F03 | Kopf schief | Fakt | TikTok | 2026-11-28 | 292 | 0,45 | Underperformer | 1 | – | – | – | 9.33 | – | – | – | 2026-12-16 22:16 |
| F03 | Kopf schief | Fakt | Instagram | – | 1381 | 1,04 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F04 | Bobbie | Geschichte | YouTube | 2026-11-30 | 1466 | 0,45 | Underperformer | 6 | 51 | 1 | 1 | 26 | 7.1 | 59.6 | 2.1 | 2026-12-17 00:35 |
| F04 | Bobbie | Geschichte | TikTok | 2026-11-30 | 250 | 0,39 | Underperformer | 1 | – | – | – | 6.65 | – | – | – | 2026-12-16 22:16 |
| F04 | Bobbie | Geschichte | Instagram | – | 155 | 0,12 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F05 | Freudentränen | Gefühl | YouTube | 2026-12-01 | 1487 | 0,46 | Underperformer | 6 | 34 | 0 | 2 | 26 | 7.4 | 59.8 | 0.8 | 2026-12-17 00:35 |
| F05 | Freudentränen | Gefühl | TikTok | 2026-12-01 | 230 | 0,36 | Underperformer | 0 | – | – | – | 8.77 | – | – | – | 2026-12-16 22:16 |
| F05 | Freudentränen | Gefühl | Instagram | – | 470 | 0,35 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F06 | 5 Dinge | Fakten-Liste | YouTube | 2026-12-01 | 1762 | 0,54 | Underperformer | 11 | 62 | 8 | 3 | 36 | 10.3 | 49.2 | 2.0 | 2026-12-17 00:35 |
| F06 | 5 Dinge | Fakten-Liste | TikTok | 2026-12-01 | 254 | 0,40 | Underperformer | 1 | 4 | – | – | 9.42 | – | – | – | 2026-12-16 22:16 |
| F06 | 5 Dinge | Fakten-Liste | Instagram | – | 159 | 0,12 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F07 | Leine ziehen | Problem-Lösung | YouTube | 2026-12-02 | 7742 | 2,38 | Winner | 48 | 221 | 0 | 45 | 31 | 44.6 | 66.4 | 3.9 | 2026-12-17 00:35 |
| F07 | Leine ziehen | Problem-Lösung | TikTok | 2026-12-02 | 261 | 0,41 | Underperformer | 0 | 9 | – | – | 7.07 | – | – | – | 2026-12-16 22:16 |
| F07 | Leine ziehen | Problem-Lösung | Instagram | – | 159 | 0,12 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F07 | Leine ziehen | Problem-Lösung | Facebook | – | 250 | 1,19 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F08 | Besuch anspringen | Problem-Lösung | YouTube | 2026-12-03 | 10942 | 3,37 | Winner | 41 | 183 | 2 | 51 | 32 | 65.0 | 64.0 | 2.6 | 2026-12-17 00:35 |
| F08 | Besuch anspringen | Problem-Lösung | TikTok | 2026-12-03 | 319 | 0,50 | Underperformer | 2 | 11 | – | – | 7.45 | – | – | – | 2026-12-16 22:16 |
| F08 | Besuch anspringen | Problem-Lösung | Instagram | – | 2120 | 1,60 | Winner | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F08 | Besuch anspringen | Problem-Lösung | Facebook | – | 363 | 1,73 | Winner | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F10 | Reaktiv | Problem-Lösung | YouTube | 2026-12-03 | 5763 | 1,77 | Winner | 20 | 127 | 1 | 17 | 45 | 51.5 | 66.5 | 3.6 | 2026-12-17 00:35 |
| F10 | Reaktiv | Problem-Lösung | TikTok | 2026-12-03 | 1607 | 2,50 | Winner | 7 | 53 | – | – | 12.53 | – | – | – | 2026-12-16 22:16 |
| F10 | Reaktiv | Problem-Lösung | Instagram | – | 1966 | 1,48 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F10 | Reaktiv | Problem-Lösung | Facebook | – | 209 | 1,00 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F11 | Schlaf | Fakt | YouTube | 2026-12-04 | 4957 | 1,53 | Winner | 21 | 133 | 2 | 9 | 33 | 31.4 | 69.6 | 3.5 | 2026-12-17 00:35 |
| F11 | Schlaf | Fakt | TikTok | 2026-12-04 | 421 | 0,66 | Underperformer | 1 | 51 | – | – | 17.74 | – | – | – | 2026-12-16 22:16 |
| F11 | Schlaf | Fakt | Instagram | – | 32100 | 24,24 | Winner | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F11 | Schlaf | Fakt | Facebook | – | 1302 | 6,20 | Winner | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F12 | Handy weg | Gefühl | YouTube | 2026-12-05 | 6124 | 1,89 | Winner | 25 | 136 | 2 | 9 | 30 | 40.0 | 47.1 | 2.8 | 2026-12-17 00:35 |
| F12 | Handy weg | Gefühl | TikTok | 2026-12-04 | 878 | 1,37 | Solide | 0 | 39 | – | – | 10.43 | – | – | – | 2026-12-16 22:16 |
| F12 | Handy weg | Gefühl | Instagram | – | 1489 | 1,12 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F13 | Jagd | Problem-Lösung | YouTube | 2026-12-06 | 1377 | 0,42 | Underperformer | 8 | 29 | 0 | 2 | 25 | 5.5 | 42.8 | 1.7 | 2026-12-17 00:35 |
| F13 | Jagd | Problem-Lösung | TikTok | 2026-12-06 | 642 | 1,00 | Solide | 0 | 11 | – | – | 7.91 | – | – | – | 2026-12-16 22:16 |
| F13 | Jagd | Problem-Lösung | Instagram | – | 1061 | 0,80 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F14 | Verziehen | Problem-Lösung | YouTube | 2026-12-07 | 4876 | 1,50 | Winner | 37 | 91 | 1 | 11 | 33 | 30.3 | 65.2 | 2.7 | 2026-12-17 00:35 |
| F14 | Verziehen | Problem-Lösung | TikTok | 2026-12-07 | 1571 | 2,45 | Winner | 0 | 35 | – | – | 9.17 | – | – | – | 2026-12-16 22:16 |
| F14 | Verziehen | Problem-Lösung | Instagram | – | 1852 | 1,40 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F15 | Alleinbleiben | Problem-Lösung | YouTube | 2026-12-08 | 7925 | 2,44 | Winner | 140 | – | 4 | 21 | 31 | 47.7 | 67.0 | 3.6 | 2026-12-17 00:35 |
| F15 | Alleinbleiben | Problem-Lösung | TikTok | 2026-12-08 | 684 | 1,07 | Solide | 0 | 12 | 0 | – | 14.6 | – | – | – | 2026-12-17 00:35 |
| F15 | Alleinbleiben | Problem-Lösung | Instagram | – | 1259 | 0,95 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F15 | Alleinbleiben | Problem-Lösung | Facebook | – | 253 | 1,20 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F16 | 89 Wörter | Fakt | YouTube | 2026-12-09 | 3865 | 1,19 | Solide | 20 | 42 | 2 | 8 | 33 | 22.3 | 55.7 | 5.2 | 2026-12-17 00:35 |
| F16 | 89 Wörter | Fakt | TikTok | 2026-12-09 | 713 | 1,11 | Solide | 0 | 35 | 0 | – | 8.51 | – | – | – | 2026-12-17 00:35 |
| F16 | 89 Wörter | Fakt | Instagram | – | 221 | 0,17 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F16 | 89 Wörter | Fakt | Facebook | – | 210 | 1,00 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F17 | Gemein | Fakt | YouTube | 2026-12-10 | 3470 | 1,07 | Solide | 11 | 26 | 0 | 3 | 28 | 17.3 | – | 3.1 | 2026-12-17 00:35 |
| F17 | Gemein | Fakt | TikTok | 2026-12-10 | 698 | 1,09 | Solide | – | 26 | 0 | – | – | – | – | – | 2026-12-17 00:35 |
| F17 | Gemein | Fakt | Instagram | – | 1339 | 1,01 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F17 | Gemein | Fakt | Facebook | – | 199 | 0,95 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F18 | Ältester Hund | Geschichte | YouTube | 2026-12-11 | 2058 | 0,63 | Underperformer | 3 | 19 | 2 | 0 | 23 | 8.7 | 58.9 | 3.9 | 2026-12-17 00:35 |
| F18 | Ältester Hund | Geschichte | TikTok | 2026-12-11 | 689 | 1,07 | Solide | – | 19 | 2 | – | – | – | – | – | 2026-12-17 00:35 |
| F18 | Ältester Hund | Geschichte | Instagram | – | 151 | 0,11 | Underperformer | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F18 | Ältester Hund | Geschichte | Facebook | – | 193 | 0,92 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F19 | Strecken | Fakt | YouTube | 2026-12-12 | 1434 | 0,44 | Underperformer | 4 | 26 | 1 | 0 | 27 | 6.2 | 53.1 | 7.9 | 2026-12-17 00:35 |
| F19 | Strecken | Fakt | TikTok | 2026-12-12 | 667 | 1,04 | Solide | – | 27 | 1 | – | – | – | – | – | 2026-12-17 00:35 |
| F19 | Strecken | Fakt | Instagram | – | 1413 | 1,07 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F19 | Strecken | Fakt | Facebook | – | 313 | 1,49 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F20 | Eifersucht | Fakt | YouTube | 2026-12-13 | 2898 | 0,89 | Solide | 5 | 53 | 3 | 4 | 23 | 11.5 | 58.7 | 4.0 | 2026-12-17 00:35 |
| F20 | Eifersucht | Fakt | TikTok | 2026-12-13 | 705 | 1,10 | Solide | – | 28 | 0 | – | – | – | – | – | 2026-12-17 00:35 |
| F20 | Eifersucht | Fakt | Instagram | – | 1361 | 1,03 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F20 | Eifersucht | Fakt | Facebook | – | 205 | 0,98 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F21 | Mann mit Hund | Fakt | YouTube | 2026-12-14 | 3027 | 0,93 | Solide | 3 | 53 | 1 | 0 | 29 | 13.6 | 74.1 | 5.4 | 2026-12-17 00:35 |
| F21 | Mann mit Hund | Fakt | TikTok | 2026-12-14 | 1100 | 1,71 | Winner | – | 105 | 0 | – | – | – | – | – | 2026-12-17 00:35 |
| F21 | Mann mit Hund | Fakt | Instagram | – | 4808 | 3,63 | Winner | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F21 | Mann mit Hund | Fakt | Facebook | – | 188 | 0,90 | Solide | – | – | – | – | – | – | – | – | 2026-12-16 22:16 |
| F22 | Fußende | Fakt | YouTube | 2026-12-15 | 3764 | 1,16 | Solide | 5 | 71 | 1 | 5 | 26 | 14.3 | 66.0 | 5.1 | 2026-12-17 00:35 |
| F22 | Fußende | Fakt | TikTok | 2026-12-15 | 260 | 0,40 | Underperformer | – | 33 | 2 | – | – | – | – | – | 2026-12-17 00:35 |
| F22 | Fußende | Fakt | Instagram | – | 1309 | 0,99 | Solide | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |
| F23 | Klingel-Bellen | Problem-Lösung | YouTube | 2026-12-16 | 6915 | 2,13 | Winner | 25 | 230 | – | – | – | – | 68.1 | – | 2026-12-17 00:35 |
| F23 | Klingel-Bellen | Problem-Lösung | TikTok | 2026-12-16 | 237 | 0,37 | Underperformer | – | 31 | 0 | – | – | – | – | – | 2026-12-17 00:35 |
| F23 | Klingel-Bellen | Problem-Lösung | Instagram | – | 19800 | 14,95 | Winner | – | – | – | – | – | – | – | – | 2026-12-17 00:35 |

**Vorlage für neue Videos** (eine Zeile pro Plattform):
| F__ | Titel | Format | Plattform | JJJJ-MM-TT | 0 | – | neu | – | – | – | – | – | – | – | – | JJJJ-MM-TT hh:mm |

Formate: Problem-Lösung · Fakt · Fakten-Liste · Geschichte · Gefühl

## 3. Learning Log
Format: Datum · Bereich · Erkenntnis · Beleg (Zahlen) · Empfehlung · Status (neu / bestätigt / widerlegt)

- **17.12.2026 · Thema** – Problem-Lösung bringt die Abos. Beleg: YT-Abos je Video: F15 Alleinbleiben 140, F07 48, F08 41, F14 35, F23 25 (in 1 Tag); Fakten-Folgen F16-F22 je 3-20. → 4 von 5 Folgen als „Nami hilft“ (Problem + Lösung) planen. *(bestätigt)*
- **17.12.2026 · YouTube** – Die neuen Clickbait-Cover ziehen auf der Startseite besser. Beleg: Thumbnail-Klickrate F19 7,9 %, F21 5,4 %, F16 5,2 %, F22 5,1 % gegenüber 0,8-2,8 % bei F03-F08 (kleine Mengen, Stand 15.12.). → Cover-Stil mit 1-2 Wörtern groß gelb + Riesen-Gesicht beibehalten. *(bestätigt)*
- **17.12.2026 · Schnitt** – Der kurze Storytelling-Schnitt hält deutlich länger. Beleg: YT „bleiben“ F21 74 %, F23 68 %, F22 66 % gegenüber 53-59 % bei F16-F20. → 32-40 s, Storytelling-Schnitt + Upgrade-Stil beibehalten. *(bestätigt)*
- **17.12.2026 · Hook** – Zahl oder Überraschung in Sekunde 0 mit Nami groß gewinnt, ein Vorwurf verliert. Beleg: F11 „23 Mal“: IG 29.700, YT 69,6 %; F13 „du rufst zu spät“: YT 42,8 %. → Erstes Bild = Action + Zahl, kein Vorwurf im Hook. *(bestätigt)*
- **17.12.2026 · Retention** – Aufrufe zum Folgen/Kommentieren früh im Video kosten Zuschauer. Beleg: Zuschauerkurven F01-F18: größter Absprung bei „Schreib's mir“/„Folg mir“. → Keinen Aufruf vor 75 % der Laufzeit, am Ende höchstens einen (≤ 2 s). *(bestätigt)*
- **17.12.2026 · Cross-Posting** – Dasselbe Video zündet selten überall gleich: Instagram und YouTube tragen, TikTok bleibt klein. Beleg: F23: YT 6.915, IG 19.800, TT 237. F11: IG 32.100, YT 4.957, TT 421. → Pro Plattform eigenen Erfolg messen (Faktor), TikTok nicht als Maßstab fürs Thema nehmen. *(bestätigt)*
- **17.12.2026 · Instagram** – Instagram belohnt Weiterschick-Themen und läuft auch mittags. Beleg: F23 19.400 in 10 h (Post 12:16), F11 29.700 mit 122 Sends; 95-99 % Nicht-Follower. → Caption mit „Schick das …“, IG-Post mittags weiter testen, an Reel-Tagen keine Bilder. *(bestätigt)*
- **17.12.2026 · TikTok** – TikTok verliert die Leute in Sekunde 1, unabhängig vom Thema. Beleg: Ø 7-12 s angesehen (YT 62 %), F22 260 und F23 229 Aufrufe trotz YT-Top; Werbung F02/F14 brachte 0-1 Follower. → Eigenen TikTok-Einstieg testen (gesprochene Frage ab Frame 0), keine TikTok-Werbung. *(bestätigt)*
- **17.12.2026 · YouTube** – 95 % der YT-Aufrufe kommen aus dem Shorts-Feed, Bindung entscheidet über die 2. Welle. Beleg: Thumbnail-CTR 3,3 % bei nur 6.733 Impressionen; F14/F15 holten nach 12-48 h eine 2. Welle. → Nie nach 2 h urteilen, frühestens nach 24 h; Cover nur für Startseite/Kanal optimieren. *(bestätigt)*
- **17.12.2026 · Tempo** – Nami darf nicht schneller sprechen. Beleg: Maurice: F18 v2 (173 WpM) zu schnell, F18 v3 (≈153 WpM + Atempausen) „perfekt“. → Kürzen nur über weniger Zeilen, Tempo ≤ 1,12 + Pausen-Standard. *(bestätigt)*
- **17.12.2026 · Look** – Das einzige dunkle Video (F11) führt überall, aber n = 1. Beleg: F11 Helligkeit 100 vs. 132-186, beste Werte auf allen 4 Plattformen. → Hell/Nacht-Test fortführen, nach 4-6 Folgen vergleichen. *(bestätigt)*

Weitere feste Muster aus früheren Analysen:
- Länge: 32–40 s halten am besten; 41–53 s Alltagsproblem ok, über 55 s schwach.
- Posting-Zeiten bisher: YouTube 10 Uhr, TikTok 18 Uhr (KI-Label an), Instagram 19 Uhr bzw. mittags (Test läuft), Facebook 8 Uhr ältere Folge + 19 Uhr neue Folge.
- Flop-Muster: Vorwurf im Hook (F13), Anlauf nach dem Hook (F15/F16 ~15 s Ø), Fakten-Listen (F06), Geschichten/Gefühl ohne Nutzen (F04, F05), Bilder-Posts direkt nach dem Reel (IG F16).
- Cross-Posting: Instagram ist der Viral-Kanal (F11 32.100, F23 19.800, F21 4.808), YouTube der Abo-Kanal, TikTok bisher nur Reichweite ohne Follower, Facebook Mitläufer.
- Werbung: TikTok-Promotion (F02, F14) brachte 0–1 Follower → nicht wiederholen.
- Hell/Nacht-Look-Test läuft (F11 einzige Nacht-Folge, beste Werte, n = 1).

## 4. Next Moves (Stand 17.12.2026)
1. **F24 Silvester und F25 Plätzchen als „Nami hilft“ posten wie geplant** – Problem-Lösung bringt 5-10× mehr Abos als Fakten-Folgen.
2. **Instagram wieder mittags posten (ca. 12 Uhr)** – F23 holte mittags 19.800 Aufrufe, Abendposts der Vorwoche meist 1.200-1.400.
3. **Alleinbleiben Teil 2 planen** – F15 ist mit 140 Abos die stärkste Abo-Quelle des Kanals.
4. **TikTok-Testversion mit gesprochener Frage ab Bild 1** – TikTok verliert in Sekunde 1, F22/F23 nur 237-260 Aufrufe trotz YT-Top.
5. **Am Ende jeder Folge ein Serienversprechen (max. 2 s) + Playlist „Nami hilft“** – Wer bleibt, soll die nächste Folge sehen, ohne frühe Folgen-Aufrufe (kosten Zuschauer).
6. **Facebook nur mit Minimalaufwand mitlaufen lassen, Ende Dezember bewerten** – 4 Follower, Reels meist 190-360 Aufrufe.

## 4b. Vorab-Ratings & Soll-Ist (ab 17.12.2026)
Regel: Jede fertige Folge bekommt vor dem Release ein Rating 1-10 mit Begründung (Datei growth/prognosen.json, Dashboard-Bereich „Anstehende Folgen & Vorab-Rating“). Skala: 1-3 Underperformer, 4-6 Solide, 7-8 Winner, 9-10 Hit.
Ist-Note frühestens 24 h nach Release: Ø Faktor YT/TT/IG → <0,4 = 2 · 0,4-0,7 = 3 · 0,7-0,9 = 4 · 0,9-1,2 = 5 · 1,2-1,5 = 6 · 1,5-2 = 7 · 2-3 = 8 · 3-5 = 9 · ≥5 = 10. Getroffen = höchstens 1 Punkt daneben. Abweichungen ins Learning Log (was habe ich falsch eingeschätzt und warum).

| Folge | Thema | Release | Soll | Begründung | Ist-Faktor | Ist-Note | Urteil |
|---|---|---|---|---|---|---|---|
| F24 | Silvester: Darf ich trösten? | 2026-12-17 10:00 | 8 | Problem-Lösung + Saison (Silvester-Angst sucht gerade jeder), Mythos-Konter „Trösten ist erlaubt“ lädt zum Teilen ein, Upgrade-Schnitt. Risiko: 39,6 s etwas lang. | – | – | anstehend |
| F25 | Giftige Plätzchen | 2026-12-18 10:00 | 8 | Gift-Thema mit großer Nachfrage (Konkurrenz „Schokolade giftig“ 849.000), Weihnachtslook, Schreck-Hook. Risiko: Thema schon oft gesehen. | – | – | anstehend |
| F26 | Knurren nicht bestrafen | 2026-12-19 10:00 | 7 | Starker Gegen-Intuitions-Hook („Schimpf mich nie fürs Knurren“), kurz (35,5 s). Aber weniger akuter Alltagsschmerz als Klingel/Leine, Samstag. | – | – | anstehend |
| F27 | Betteln am Tisch | 2026-12-20 10:00 | 8 | Jeder kennt es, Partner-Pointe („Dein Partner muss auch mitmachen“) zum Weiterschicken, Upgrade-Stil 8,6, 34,5 s. Risiko: Sonntag. | – | – | anstehend |
| F28 | Lass mich schnüffeln | 2026-12-21 10:00 | 7 | Gassi-Thema wie F07 Leine (Top-Abo-Video), klarer Konter „Nicht ziehen!“, 33,8 s. Risiko: wirkt wie Fortsetzung von F07, neue Welt noch unerprobt. | – | – | anstehend |

## 5. Update-Protokoll
| Datum | Was | Quelle |
|---|---|---|
| 2026-12-17 00:35 | Live-Abruf YouTube (Aufrufe live, Detailwerte Analytics bis 15.12.), TikTok (F15–F23), Instagram (F08, F10–F23), Follower YT/TT/IG; Facebook vom 16.12. | Claude in Chrome |
| 2026-12-17 00:50 | Vorab-Ratings F24-F28 (8, 8, 7, 8, 7), Soll-Ist-Bereich im Dashboard | Claude |

## 6. TikTok-Uhrzeit-Test (ab 17.12.2026, Maurice)
Bisher fast alles um 18:00 (Median F13-F20: 680 Aufrufe). Jetzt wechselnde Zeiten, Instagram fest 12:00:
| Folge | Tag | TT-Zeit | Aufrufe nach 24 h | Ø Sek. | Faktor vs. 680 |
|---|---|---|---|---|---|
| F24 | Do 17.12. | 09:00 | | | |
| F25 | Fr 18.12. | 12:00 | | | |
| F26 | Sa 19.12. | 07:00 | | | |
| F27 | So 20.12. | 11:00 | | | |
| F28 | Mo 21.12. | 13:00 | | | |
Danach weiter wechselnd. Auswertung: Aufrufe nach 24 h je Uhrzeit, Gewinner erst nach mind. 2 Folgen pro Zeitfenster benennen (Thema verzerrt einzelne Werte).
