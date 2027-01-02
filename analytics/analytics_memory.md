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
| Facebook | 4 (vorher 2 am 2026-12-09) | 2026-12-16 22:16 | 206 |

## 2. Video-Datenbank
Spalten: Abos = neue Abos (YT) bzw. neue Follower (IG). Ø Sek. = durchschnittliche Wiedergabe pro Aufruf.

| Folge | Titel | Format | Plattform | Datum | Aufrufe | Faktor | Status | Abos | Likes | Komm. | Shares | Saves | Ø Sek. | Watch h | bleiben % | CTR % | Stand |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F01 | Kaugummi | Fakt | YouTube | 2026-11-29 | 1090 | 0,34 | Underperformer | 1 | 27 | 2 | 0 | – | 42 | 7.7 | 57.0 | 5.7 | 2026-12-20 23:10 | YT 980 Abos, F27 54K/13 h (85 %); TT F27 759/11 h, IG F27 2.303/11 h (schwach); IG 115 Follower. Aktivste Zeiten gelesen (s. Abschnitt 7) | Claude in Chrome |
| 2026-12-20 16:30 | YT 929 Abos, 449K/28 T; F27 Betteln YT 22K/6 h (85 %); F26 nach Tag 1 Plateau 74K, F25 82K, F24 161,7K, F23 56,7K; TT F24 steht bei 89K, F27 (11:00, normale Fassung) 752/4 h; IG F26 7.514, F27 1.985/4 h; Next Moves neu (5) | Claude in Chrome |
| 2026-12-20 01:50 | YT 857 Abos, 343K/48 h; F26 Knurren YT 69.747 in 15,7 h (83 %) = bester Start; F24 144K, F25 82K; TT F24 89K, F26 nur 2.151, F25 1.305; TT 243 Follower; IG 105 Follower, F26 5.833; Widget aktualisiert | Claude in Chrome |
| 2026-12-19 11:05 | Morgen: YT 664 Abos, 235K/48 h, F24 134,6K, F25 78,8K, F23 21K; F26 YT 1.877 in 59 Min.; TT F24 84K, F23 30K, F26 (07:00) 1.465/4 h, F25 1.235; TT 231 Follower | Claude in Chrome |
| 2026-12-18 20:55 | YT-Explosion: F24 112K, F25 62K in 10,8 h (79 %), 184K Aufrufe/48 h, Abos 629 (+189 seit 17.12. abends); TT F24 69K, F23 26K, F25 nur 1.023/8 h, TT-Follower 186; IG F24 17.586, F25 3.877 | Claude in Chrome |
| 2026-12-18 14:10 | F24 viral: TT 53K (+64 Follower, 614 Saves, 347 Shares), YT 47.423 (+48 Abos, 77,9 %), IG 16.282; F23 TT von F24 mitgezogen 239→13K; YT 492 Abos; F25 Start YT 3.380/4 h, IG 1.975/2 h, TT 466/2 h | Claude in Chrome |
| 2026-12-17 22:50 | Abend-Abruf: F24 TikTok 15K/952 Likes/99 Shares/197 Saves/+23 Follower (bestes TikTok aller Zeiten, 3. Welle ab ~16 Uhr), YT 5.509/73,9 %/+5, IG 7.976/72 Shares; F23 IG 24.802, TT 1.527. Follower YT 440, TT 92, IG 96 | Claude in Chrome |
| 2026-12-17 15:45 | F24 TikTok-Zwischenstand (Welle 2, Rekord-Bindung) in Abschnitt 6 | Claude in Chrome |
| 2026-12-17 02:10 |
| F01 | Kaugummi | Fakt | TikTok | 2026-11-28 | 287 | 0,45 | Underperformer | 0 | 8 | 8 | – | – | 10.52 | – | – | – | 2026-12-17 02:10 |
| F01 | Kaugummi | Fakt | Instagram | 2026-12-03 | 167 | 0,13 | Underperformer | 0 | 3 | 0 | 0 | 2 | 9 | – | – | – | 2026-12-17 02:10 |
| F02 | Shiba fast ausgestorben | Geschichte | YouTube | 2026-11-30 | 1458 | 0,45 | Underperformer | 4 | 34 | 1 | 1 | – | 27 | 6.0 | 47.7 | 1.1 | 2026-12-17 02:10 |
| F02 | Shiba fast ausgestorben | Geschichte | TikTok | 2026-11-28 | 3984 | 6,19 | Winner (beworben) | 1 | 140 | 2 | – | – | 1.67 | – | – | – | 2026-12-17 02:10 |
| F02 | Shiba fast ausgestorben | Geschichte | Instagram | 2026-12-03 | 492 | 0,37 | Underperformer | 0 | 11 | 0 | 2 | 3 | 18 | – | – | – | 2026-12-17 02:10 |
| F03 | Kopf schief | Fakt | YouTube | 2026-11-30 | 1986 | 0,61 | Underperformer | 8 | 46 | 0 | 2 | – | 30 | 10.9 | 58.4 | 0.8 | 2026-12-17 02:10 |
| F03 | Kopf schief | Fakt | TikTok | 2026-11-28 | 296 | 0,46 | Underperformer | 1 | 18 | 1 | – | – | 9.33 | – | – | – | 2026-12-17 02:10 |
| F03 | Kopf schief | Fakt | Instagram | 2026-12-03 | 1382 | 1,04 | Solide | 1 | 53 | 2 | 5 | 7 | 19 | – | – | – | 2026-12-17 02:10 |
| F04 | Bobbie | Geschichte | YouTube | 2026-11-30 | 1466 | 0,45 | Underperformer | 6 | 53 | 1 | 1 | – | 26 | 7.1 | 59.6 | 2.1 | 2026-12-17 02:10 |
| F04 | Bobbie | Geschichte | TikTok | 2026-11-30 | 253 | 0,39 | Underperformer | 1 | 9 | 1 | – | – | 6.65 | – | – | – | 2026-12-17 02:10 |
| F04 | Bobbie | Geschichte | Instagram | 2026-12-04 | 158 | 0,12 | Underperformer | 0 | 3 | 0 | 0 | 1 | 9 | – | – | – | 2026-12-17 02:10 |
| F05 | Freudentränen | Gefühl | YouTube | 2026-12-01 | 1487 | 0,46 | Underperformer | 6 | 36 | 0 | 2 | – | 26 | 7.4 | 59.8 | 0.8 | 2026-12-17 02:10 |
| F05 | Freudentränen | Gefühl | TikTok | 2026-12-01 | 233 | 0,36 | Underperformer | 0 | 5 | 1 | – | – | 8.77 | – | – | – | 2026-12-17 02:10 |
| F05 | Freudentränen | Gefühl | Instagram | 2026-12-04 | 473 | 0,36 | Underperformer | 1 | 14 | 0 | 0 | 3 | 14 | – | – | – | 2026-12-17 02:10 |
| F06 | 5 Dinge | Fakten-Liste | YouTube | 2026-12-01 | 1762 | 0,54 | Underperformer | 11 | 64 | 8 | 3 | – | 36 | 10.3 | 49.2 | 2.0 | 2026-12-17 02:10 |
| F06 | 5 Dinge | Fakten-Liste | TikTok | 2026-12-01 | 257 | 0,40 | Underperformer | 1 | 4 | 1 | – | – | 9.42 | – | – | – | 2026-12-17 02:10 |
| F06 | 5 Dinge | Fakten-Liste | Instagram | 2026-12-04 | 161 | 0,12 | Underperformer | 0 | 3 | 0 | 1 | 2 | 12 | – | – | – | 2026-12-17 02:10 |
| F07 | Leine ziehen | Problem-Lösung | YouTube | 2026-12-02 | 7742 | 2,38 | Winner | 48 | 229 | 0 | 45 | – | 31 | 44.6 | 66.4 | 3.9 | 2026-12-17 02:10 |
| F07 | Leine ziehen | Problem-Lösung | TikTok | 2026-12-02 | 265 | 0,41 | Underperformer | 0 | 9 | 0 | – | – | 7.07 | – | – | – | 2026-12-17 02:10 |
| F07 | Leine ziehen | Problem-Lösung | Instagram | 2026-12-05 | 160 | 0,12 | Underperformer | 0 | 4 | 0 | 0 | 2 | 10 | – | – | – | 2026-12-17 02:10 |
| F07 | Leine ziehen | Problem-Lösung | Facebook | 2026-12-09 | 252 | 1,22 | Solide | – | 2 | 0 | 0 | 0 | 7 | – | – | – | 2026-12-17 02:10 |
| F08 | Besuch anspringen | Problem-Lösung | YouTube | 2026-12-03 | 10942 | 3,37 | Winner | 41 | 234 | 2 | 51 | – | 32 | 65.0 | 64.0 | 2.6 | 2026-12-17 02:10 |
| F08 | Besuch anspringen | Problem-Lösung | TikTok | 2026-12-03 | 327 | 0,51 | Underperformer | 2 | 11 | 0 | – | – | 7.45 | – | – | – | 2026-12-17 02:10 |
| F08 | Besuch anspringen | Problem-Lösung | Instagram | 2026-12-05 | 2120 | 1,60 | Winner | 12 | 116 | 0 | 32 | 20 | 18 | – | – | – | 2026-12-17 02:10 |
| F08 | Besuch anspringen | Problem-Lösung | Facebook | 2026-12-10 | 366 | 1,78 | Winner | – | 3 | 0 | 0 | 0 | 7 | – | – | – | 2026-12-17 02:10 |
| F10 | Reaktiv | Problem-Lösung | YouTube | 2026-12-03 | 5763 | 1,77 | Winner | 20 | 139 | 1 | 17 | – | 45 | 51.5 | 66.5 | 3.6 | 2026-12-17 02:10 |
| F10 | Reaktiv | Problem-Lösung | TikTok | 2026-12-03 | 1823 | 2,83 | Winner | 7 | 59 | 0 | – | – | 12.53 | – | – | – | 2026-12-17 02:10 |
| F10 | Reaktiv | Problem-Lösung | Instagram | 2026-12-05 | 1966 | 1,48 | Solide | 2 | 53 | 0 | 23 | 16 | 16 | – | – | – | 2026-12-17 02:10 |
| F10 | Reaktiv | Problem-Lösung | Facebook | 2026-12-12 | 210 | 1,02 | Solide | – | 2 | 0 | 0 | 0 | 3 | – | – | – | 2026-12-17 02:10 |
| F11 | Schlaf | Fakt | YouTube | 2026-12-04 | 4957 | 1,53 | Winner | 21 | 137 | 2 | 9 | – | 33 | 31.4 | 69.6 | 3.5 | 2026-12-17 02:10 |
| F11 | Schlaf | Fakt | TikTok | 2026-12-04 | 430 | 0,67 | Underperformer | 1 | 52 | 0 | – | – | 17.74 | – | – | – | 2026-12-17 02:10 |
| F11 | Schlaf | Fakt | Instagram | 2026-12-06 | 32195 | 24,30 | Winner | 35 | 1216 | 5 | 371 | 121 | 20 | – | – | – | 2026-12-17 02:10 |
| F11 | Schlaf | Fakt | Facebook | 2026-12-11 | 1310 | 6,36 | Winner | – | 5 | 0 | 0 | 0 | 3 | – | – | – | 2026-12-17 02:10 |
| F12 | Handy weg | Gefühl | YouTube | 2026-12-05 | 6124 | 1,89 | Winner | 25 | 153 | 2 | 9 | – | 30 | 40.0 | 47.1 | 2.8 | 2026-12-17 02:10 |
| F12 | Handy weg | Gefühl | TikTok | 2026-12-04 | 897 | 1,39 | Solide | 0 | 40 | 8 | – | – | 10.43 | – | – | – | 2026-12-17 02:10 |
| F12 | Handy weg | Gefühl | Instagram | 2026-12-06 | 1490 | 1,12 | Solide | 0 | 64 | 2 | 2 | 4 | 14 | – | – | – | 2026-12-17 02:10 |
| F12 | Handy weg | Gefühl | Facebook | 2026-12-16 | 204 | 0,99 | Solide | – | 1 | 0 | 0 | 0 | 2 | – | – | – | 2026-12-17 02:10 |
| F13 | Jagd | Problem-Lösung | YouTube | 2026-12-06 | 1377 | 0,42 | Underperformer | 8 | 33 | 0 | 2 | – | 25 | 5.5 | 42.8 | 1.7 | 2026-12-17 02:10 |
| F13 | Jagd | Problem-Lösung | TikTok | 2026-12-06 | 644 | 1,00 | Solide | 0 | 11 | 0 | – | – | 7.91 | – | – | – | 2026-12-17 02:10 |
| F13 | Jagd | Problem-Lösung | Instagram | 2026-12-06 | 1062 | 0,80 | Solide | 0 | 22 | 0 | 0 | 1 | 10 | – | – | – | 2026-12-17 02:10 |
| F14 | Verziehen | Problem-Lösung | YouTube | 2026-12-07 | 4876 | 1,50 | Winner | 37 | 155 | 1 | 11 | – | 33 | 30.3 | 65.2 | 2.7 | 2026-12-17 02:10 |
| F14 | Verziehen | Problem-Lösung | TikTok | 2026-12-07 | 1572 | 2,44 | Winner | 0 | 35 | 0 | – | – | 9.17 | – | – | – | 2026-12-17 02:10 |
| F14 | Verziehen | Problem-Lösung | Instagram | 2026-12-07 | 1853 | 1,40 | Solide | 3 | 75 | 0 | 4 | 5 | 15 | – | – | – | 2026-12-17 02:10 |
| F14 | Verziehen | Problem-Lösung | Facebook | 2026-12-15 | 194 | 0,94 | Solide | – | 0 | 0 | 0 | 0 | 3 | – | – | – | 2026-12-17 02:10 |
| F15 | Alleinbleiben | Problem-Lösung | YouTube | 2026-12-08 | 7925 | 2,44 | Winner | 140 | 359 | 4 | 21 | – | 31 | 47.7 | 67.0 | 3.6 | 2026-12-17 02:10 |
| F15 | Alleinbleiben | Problem-Lösung | TikTok | 2026-12-08 | 684 | 1,06 | Solide | 0 | 12 | 0 | – | – | 14.6 | – | – | – | 2026-12-17 02:10 |
| F15 | Alleinbleiben | Problem-Lösung | Instagram | 2026-12-08 | 1260 | 0,95 | Solide | 5 | 69 | 0 | 3 | 6 | 14 | – | – | – | 2026-12-17 02:10 |
| F15 | Alleinbleiben | Problem-Lösung | Facebook | 2026-12-13 | 567 | 2,75 | Winner | – | 2 | 0 | 0 | 0 | 3 | – | – | – | 2026-12-17 02:10 |
| F16 | 89 Wörter | Fakt | YouTube | 2026-12-09 | 3865 | 1,19 | Solide | 20 | 130 | 2 | 8 | – | 33 | 22.3 | 55.7 | 5.2 | 2026-12-17 02:10 |
| F16 | 89 Wörter | Fakt | TikTok | 2026-12-09 | 713 | 1,11 | Solide | 0 | 35 | 0 | – | – | 8.51 | – | – | – | 2026-12-17 02:10 |
| F16 | 89 Wörter | Fakt | Instagram | 2026-12-09 | 222 | 0,17 | Underperformer | 0 | 7 | 2 | 1 | 3 | 11 | – | – | – | 2026-12-17 02:10 |
| F16 | 89 Wörter | Fakt | Facebook | 2026-12-09 | 210 | 1,02 | Solide | – | 0 | 0 | 0 | 0 | 2 | – | – | – | 2026-12-17 02:10 |
| F17 | Gemein | Fakt | YouTube | 2026-12-10 | 3470 | 1,07 | Solide | 11 | 90 | 0 | 3 | – | 28 | 17.3 | – | 3.1 | 2026-12-17 02:10 |
| F17 | Gemein | Fakt | TikTok | 2026-12-10 | 698 | 1,08 | Solide | – | 26 | 0 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F17 | Gemein | Fakt | Instagram | 2026-12-10 | 1340 | 1,01 | Solide | 1 | 47 | 0 | 5 | 11 | 11 | – | – | – | 2026-12-17 02:10 |
| F17 | Gemein | Fakt | Facebook | 2026-12-10 | 199 | 0,97 | Solide | – | 1 | 0 | 0 | 0 | 4 | – | – | – | 2026-12-17 02:10 |
| F18 | Ältester Hund | Geschichte | YouTube | 2026-12-11 | 2058 | 0,63 | Underperformer | 3 | 29 | 2 | 0 | – | 23 | 8.7 | 58.9 | 3.9 | 2026-12-17 02:10 |
| F18 | Ältester Hund | Geschichte | TikTok | 2026-12-11 | 689 | 1,07 | Solide | – | 19 | 2 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F18 | Ältester Hund | Geschichte | Instagram | 2026-12-11 | 152 | 0,11 | Underperformer | 0 | 2 | 0 | 0 | 1 | 5 | – | – | – | 2026-12-17 02:10 |
| F18 | Ältester Hund | Geschichte | Facebook | 2026-12-11 | 196 | 0,95 | Solide | – | 0 | 0 | 0 | 0 | 2 | – | – | – | 2026-12-17 02:10 |
| F19 | Strecken | Fakt | YouTube | 2026-12-12 | 1434 | 0,44 | Underperformer | 4 | 37 | 1 | 0 | – | 27 | 6.2 | 53.1 | 7.9 | 2026-12-17 02:10 |
| F19 | Strecken | Fakt | TikTok | 2026-12-12 | 667 | 1,04 | Solide | – | 27 | 1 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F19 | Strecken | Fakt | Instagram | 2026-12-12 | 1414 | 1,07 | Solide | 3 | 28 | 1 | 7 | 9 | 12 | – | – | – | 2026-12-17 02:10 |
| F19 | Strecken | Fakt | Facebook | 2026-12-12 | 204 | 0,99 | Solide | – | 1 | 0 | 0 | 0 | 4 | – | – | – | 2026-12-17 02:10 |
| F20 | Eifersucht | Fakt | YouTube | 2026-12-13 | 2898 | 0,89 | Solide | 5 | 63 | 3 | 4 | – | 23 | 11.5 | 58.7 | 4.0 | 2026-12-17 02:10 |
| F20 | Eifersucht | Fakt | TikTok | 2026-12-13 | 705 | 1,09 | Solide | – | 28 | 0 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F20 | Eifersucht | Fakt | Instagram | 2026-12-13 | 1362 | 1,03 | Solide | 2 | 36 | 2 | 4 | 6 | 11 | – | – | – | 2026-12-17 02:10 |
| F20 | Eifersucht | Fakt | Facebook | 2026-12-13 | 205 | 1,00 | Solide | – | 2 | 0 | 0 | 0 | 3 | – | – | – | 2026-12-17 02:10 |
| F21 | Mann mit Hund | Fakt | YouTube | 2026-12-14 | 3027 | 0,93 | Solide | 3 | 68 | 1 | 0 | – | 29 | 13.6 | 74.1 | 5.4 | 2026-12-17 02:10 |
| F21 | Mann mit Hund | Fakt | TikTok | 2026-12-14 | 1100 | 1,71 | Winner | – | 105 | 0 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F21 | Mann mit Hund | Fakt | Instagram | 2026-12-14 | 4857 | 3,67 | Winner | 2 | 56 | 1 | 34 | 10 | 19 | – | – | – | 2026-12-17 02:10 |
| F21 | Mann mit Hund | Fakt | Facebook | 2026-12-14 | 206 | 1,00 | Solide | – | 1 | 0 | 0 | 0 | 3 | – | – | – | 2026-12-17 02:10 |
| F22 | Fußende | Fakt | YouTube | 2026-12-15 | 3764 | 1,16 | Solide | 5 | 96 | 1 | 5 | – | 26 | 14.3 | 66.0 | 5.1 | 2026-12-17 02:10 |
| F22 | Fußende | Fakt | TikTok | 2026-12-15 | 260 | 0,40 | Underperformer | – | 33 | 2 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F22 | Fußende | Fakt | Instagram | 2026-12-15 | 1310 | 0,99 | Solide | 1 | 44 | 1 | 13 | 4 | 12 | – | – | – | 2026-12-17 02:10 |
| F22 | Fußende | Fakt | Facebook | 2026-12-15 | 238 | 1,16 | Solide | – | 1 | 0 | 0 | 0 | 4 | – | – | – | 2026-12-17 02:10 |
| F23 | Klingel-Bellen | Problem-Lösung | YouTube | 2026-12-16 | 6915 | 2,13 | Winner | 25 | 239 | – | – | – | – | – | 68.1 | – | 2026-12-17 02:10 |
| F23 | Klingel-Bellen | Problem-Lösung | TikTok | 2026-12-16 | 239 | 0,37 | Underperformer | – | 31 | 0 | – | – | – | – | – | – | 2026-12-17 02:10 |
| F23 | Klingel-Bellen | Problem-Lösung | Instagram | 2026-12-16 | 20010 | 15,10 | Winner | 10 | 660 | 3 | 219 | 146 | 20 | – | – | – | 2026-12-17 02:10 |
| F23 | Klingel-Bellen | Problem-Lösung | Facebook | 2026-12-16 | 203 | 0,99 | Solide | – | 1 | 0 | 0 | 1 | 4 | – | – | – | 2026-12-17 02:10 |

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
- TikTok-Deckel (17.12.): F13-F20 alle 644-713 Aufrufe = Test-Pool ohne 2. Welle. Ø-Wiedergabe 7-18 s bei 40-58 s, ganz gesehen 1-8 %. Like-Rate (F21 9,5 %) zählt wenig gegen Wiedergabezeit/Shares/Saves. Alter Kanal nicht die Ursache. Plan: TikTok-eigene 20-30-s-Schnitte mit Payoff in Sek. 1 testen, neuer Kanal erst wenn 5 solche Tests auch bei ~700 hängen.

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

| 2026-12-17 02:10 | Ergänzt: Instagram + Facebook komplett aus Business-Suite-Insights (Likes, Kommentare, Shares, Saves, Reichweite, Ø Wiedergabe), TikTok F01–F23 Likes/Kommentare, YouTube-Likes (Shorts-Seiten) | Claude in Chrome |

## 6. TikTok-Uhrzeit-Test (ab 17.12.2026, Maurice)
Bisher fast alles um 18:00 (Median F13-F20: 680 Aufrufe). Jetzt wechselnde Zeiten, Instagram fest 12:00:
| Folge | Tag | TT-Zeit | Aufrufe nach 24 h | Ø Sek. | Faktor vs. 680 |
|---|---|---|---|---|---|
| F24 | Do 17.12. | 09:00 | 24 h ≈ 40-45K (29 h: 53K) | 20,5 | ~60× |
| F25 | Fr 18.12. | 12:00 | ~1.150 (23 h: 1.235) | | 1,7× |
| F26 | Sa 19.12. | 07:00 | ~2.100 (18 h: 2.151) | | ~3× |
| F27 | So 20.12. | 11:00 | (11 h: 759) | | ~1,1× |
| F28 | Mo 21.12. | 13:00 | (10 h: 1.107; 23.12.: 1.271) | 16,0 | ~1,9× (Stand 23.12.) |
| F29 | Di 22.12. | 08:00 | (Stand 23.12. 21:20 siehe videos.csv) | | |
| F30 | Mi 23.12. | 10:00 | 11 h: 4.572; 38 h: 5.046 | 18,9 | ~7× |
| F31 | Do 24.12. | 10:00 | (14 h: 2.056) | 18,7 | ~3× (nach 14 h) |
Zwischenstand F24 17.12. 15:40 (TikTok Studio): 1.596 Aufrufe, 165 Likes, 4 Komm., 7 Shares, 20 Saves, Ø 19,53 s (Rekord, alt F11 17,7), 33 % ganz gesehen (alt max 7,9 %), 85 % bei 0:01, 71 % bei 0:03, 38 % bei 0:20, 1 Follower, 99,6 % For You. Verlauf: Std. 1 ~430, Std. 2-5 ~120-170/h (Delle), Std. 6-7 ~330/h = 2. Welle. Bremse: Shares 0,4 %, Einstieg. 24-h-Wert am 18.12. 09:00 nachtragen.
Update 22:50: F24 TikTok 15K, 952 Likes, 13 Komm., 99 Shares (0,66 %), 197 Saves, 23 neue Follower, Ø 18,4 s, 31 % ganz; nach der Delle kam ab Std. 7 eine 3. große Welle. Lehre: nicht nach 6 h urteilen; Saison-Problem-Lösung + Saves trägt. Ein Datenpunkt, Zeit allein nicht beweisbar.
Danach weiter wechselnd. Auswertung: Aufrufe nach 24 h je Uhrzeit, Gewinner erst nach mind. 2 Folgen pro Zeitfenster benennen (Thema verzerrt einzelne Werte).

## 7. Aktivste Zeiten (gelesen 20.12.2026, Ortszeit Berlin)
- **YouTube** (Studio Zielgruppe, 28 Tage): Mo-Fr bis ~12 Uhr fast nichts, aktiv 13-22 Uhr, Spitze ~16-20 Uhr. Sa/So schon ab ~9 Uhr aktiv, Spitze 10-13 + 17-20 Uhr. Starts bestätigen: Wochenend-Folgen um 10:00 (F26 Sa, F27 So) je ~22K in 6 h; Wochentags-10:00 (F24 Do 5,5K/12 h, F25 Fr 7,6K/5 h) zäher. 98,9 % Nicht-Abonnenten, 70 % Handy, 15 % TV.
- **TikTok** (Follower-Aktivität, 244 Follower, 99,6 % For You → wenig aussagekräftig): Do/Fr kleiner Morgen-Peak 7 Uhr, Anstieg ab 12, Plateau 14-21, Spitze 19-21 Uhr. Sa Spitze 12 Uhr, hoch bis 21 Uhr. Test-Ergebnisse 24 h: 09:00 F24 ~44K (Ausreißer/Thema), 12:00 F25 ~1,15K, 07:00 F26 ~2,1K, 11:00 F27 ~0,76K, alt 18:00 Median 680.
- **Instagram**: keine Aktivitätsgrafik; empirisch 12:00 (F23 25K, F24 18,7K, F25 6,4K, F26 7,7K) ≫ 19:00 früher ~1,3K.
- Empfehlung 20.12.: YT Mo-Fr 13:00, Sa/So 10:00; IG 12:00 bleibt; TikTok noch offen (Test 09:00 + 19:00 wiederholen), FB egal.

### Update 2026-12-21 22:45
- YT 1.084 Abos (+104, 1.000 geknackt), 164,5K Aufrufe/48 h. F28 Schnüffeln (erster 13:00-Start): 25,7K in 9,7 h, Ø 75 %, 713 Likes (F27 10:00-Start: 54K in 13 h). F24 zweite Welle zu Silvester: 199K (+52K/48 h).
- TT 245 Follower; F28 1.107 in 9,7 h (13:00) = besser als F27 11:00 (779). F24 90K Stillstand. F29 auf TikTok für 08:00 geplant (nicht 09:00).
- IG 116 Follower; F28 3.783 in 10,7 h, 24 Shares. F26 7.839, F27 2.550. FB je ~150-215.

### Prognose 3 Monate YouTube (22.12. 16:10, Maurice gefragt)
Basis: 28 T 611,6K Aufrufe, +1.105 Abos (1,8/1.000), 48 h 149,5K, gesamt 1.156. F29 15,3K/6 h, 86 %.
Konservativ ~3 Mio. Aufrufe bis 22.03., ~3.500 Abos · Basis ~5 Mio., ~7.500 Abos (Ende Jan ~3.500, Ende Feb ~5.500) · Optimistisch ~9 Mio., ~15.000 Abos.
Stufe 1 (3 Mio./90 T, Start ~0,65 Mio.): optimistisch ~Mitte Jan, Basis ~Anfang Feb, konservativ ~Ende Feb (KORRIGIERT, erst falsch "alle Jan"); voll-YPP (20 Mio./90 T ab 01.02.) in keinem.

### Update 2026-12-22 22:15
- YT 1.292 Abos (+208 in 24 h, Rekord), 185K/48 h. F29 Weihnachtsbaum (10:00): 69K in 12,2 h, Ø 86 %, 1.283 Likes = bester Start seit F24. F28 (13:00) holte an Tag 2 nach: 51K. F24 211K.
- 10:00 vs 13:00: F29 69K/12 h vs F28 27,6K/12 h, aber Thema F29 stärker → Hinweis, kein Beweis.
- TT 247, F29 851/14 h (08:00) < F28 1.224 (13:00). IG F29 3.657/10 h, F28 4.995. FB unter 220.
- Prognosen F30-F33 angehoben (prognosen.json erwartung).

### Update 2026-12-23 20:55
- YT 1.621 Abos (+329 in 22 h, neuer Rekord), 337K/48 h. F29 164K nach 34 h (Ø 86 %) = 2. Hit nach F24. F30 Gänsebraten 30,6K/10,8 h, Ø 78 % (unter F29 69K/12 h, Erwartung 50-90K/24 h wackelt; F28 hat an Tag 2 verdoppelt).
- TT 262 (+15); F30 4.534/~11 h um 10:00 = bester TT-Start seit F24. TT-Zeittest: 10-13 Uhr > 8 Uhr.
- IG 125 (+9); F29 5.850, F30 2.131/9 h. FB F30 0 nach <2 h.

### Update 2026-12-23 21:20 (Komplettabgleich)
- Alle Detailwerte aller 110 Einträge gelesen: YT 29, TT 29, IG 29, FB 23 (F03 auf Facebook vom 17.12. fehlte und ist ergänzt). Neu: verlauf.csv, tageswerte.csv, bindung.csv, follower_verlauf.csv, tagesanalyse.json; Ablauf in growth/sync/ANLEITUNG.md.
- YT F29 165.279 (+96.300 seit 22.12.), F24 247.518 (+36.805), F23 76.231. TT F30 4.572 in 11 h. YT 1.625 Abos.
- Mittige „Schreib's mir“-Aufrufe: F15, F17, F18, F20 verlieren dort 27-43 Punkte auf YT. Endwert YT: F23-F28 51-66 %, davor höchstens 32 %.
- F34 (8) und F35 (7) bewertet.

### Update 2026-12-24 23:50 (Komplettabgleich)
- 30 Folgen, 114 Zeilen, 1.377.088 Aufrufe. YT 1.785 Abos (+160), TT 283 (+21), IG 131 (+6), FB 4.
- YT F31 52.265 in 13,8 h (Heiligabend, Prognose 30-60K/24 h), F24 282.965 (+35.447), F29 179.638 (nur noch +14.359), F30 35.697 unter Erwartung 50-90K. 23.12.: 186.383 Aufrufe, +294 Abos (Rekord).
- TT F31 (10:00): 2.056 in 13,8 h, aber Bestwerte: 73 % nach 3 s, 38,6 % ganz gesehen, 16,6 % Likes. IG-Starts fallend: F28/F29 ~3,7K, F30 2,1K, F31 1,7K.
- FB F31 lief um 10:01 statt 19:00. TikTok meldete für F30 0 neue Follower und Reichweite 1 = Fehlwerte, nicht übernommen (gestern 17).
- NEU: IG „Neue Follower“ je Tag steht in Meta Ergebnisse (ab 03.12. nachgetragen).

### Update 2026-12-25 20:55 (Komplettabgleich)
- 31 Folgen, 118 Zeilen, 1.429.175 Aufrufe. YT 1.836 Abos (+51), TT 295 (+12), IG 134 (+3), FB 4 (nicht neu gelesen).
- YT F32 Karton nur 3.853 in 10,9 h (Prognose 25-50K/24 h), Bleiben 73,2 % und Ø 76 % aber normal. Ganzer Kanal am 1. Feiertag ruhig: +45.691 in 21 h, F24 +11.707 (davor +35.447). 24.12.: 125.500 Aufrufe, +138 Abos. F31 62.557 nach 35 h.
- TT F32 (09:00): 2.794 in 11,9 h, 69 % nach 3 s, 13 Follower. F31 22 Follower bei 2.169 Aufrufen (10 je 1.000). IG F32 1.744 in 8,9 h.
- Seit 25.12. 00 Uhr: F33-F35 auf YT mit F24 verknüpft + Weiterschick-Satz. Wirkung ab 27.12. prüfen. F33-Erwartung gesenkt auf 40-100K/24 h.
- F01-Instagram fehlte in der Meta-Liste (28-Tage-Fenster), Wert vom 24.12. bleibt. TikTok-Kurven nur für F23/F24/F27-F32 neu gelesen und übernommen, ältere vom 24.12.; YT-Kurven F22-F31 neu.

### Update 2026-12-26 21:20 (Komplettabgleich)
- 32 Folgen (F09 fehlt), 122 Zeilen, 1.964.171 Aufrufe (+534.996, davon F33 485.983). YT 2.296 Abos (+460), TT 437 (+142), IG 142 (+8), FB 4 (nicht neu gelesen).
- F33 Silvester-Plan = größtes Video: YT 307.660 in 11,3 h (F24 307.048), Shares 0,80 %, +388 Abos. TT 171.799 in 12,5 h, Shares 1,52 %, 182 Follower. IG 6.483. Bindung normal (70,5 % bleiben), das Weiterschicken macht den Unterschied.
- F32 Karton bleibt schwach: YT 7.225 nach 35 h. 25.12.: 51.509 YT-Aufrufe, +73 Abos. Verknüpfung F33 zu F24 noch ohne klare Wirkung, am 27.12. erneut prüfen.
- F35 seit 21:14 = Braunes Rauschen (vorher Ohrenschützer). F34 und F35 waren auf YT/TT geplant (gegen 21 Uhr), F36 nirgends, Instagram F34-F36 offen. Prognosen F34/F35 angehoben, F36 ergänzt.
- YT-Tageswert 22.12. von YouTube leicht korrigiert (160.124 auf 159.445).

### Nachtstand 2026-12-27 00:30 + Partner-Stand (Maurice: ab jetzt in jedem Bericht)
- YT 2.415 Abos, F33 394.764 nach 14,5 h (Ø 75 %, 8.468 Likes), 48 h 496.479; 26.12. gerechnet ~445K = bester Tag. TT 451, F33 189.036. IG 149, F33 8.687. F34-F42 auf YT + TT bis 4.1. geplant (F35 = Braunes Rauschen).
- KORREKTUR: Für YPP zählen nur aktive Aufrufe (engaged/qualified), ~57-58 % der Aufrufe. Studio „Einnahmen“ (Stand 21.12.): 345.328 von 3 Mio.; eigene Summe jetzt ~888.000. Studio-Inhaltsliste zeigt beide Werte je Short. Frühere Schätzungen mit rohen Aufrufen waren zu optimistisch.
- Stufe 1 (500 Abos, 3 Uploads/90 T, 3 Mio. aktive Shorts-Aufrufe/90 T) bei Tempo 18.-26.12. (158K/Tag) ~19.1., 118K/Tag ~26.1., 60K/Tag ~Ende Feb. Stufe 2: 1.000 Abos + 10 Mio. (Bewerbung bis 31.1.), ab 1.2.2027 20 Mio.; Shorts-Geld nur bei laufend 10 Mio./90 T. Aktuell ~92K aktive/Tag, nötig für 20 Mio. 222K/Tag.
- 2-Faktor-Anmeldung fehlt noch. YT-Regel: eigene Figur + eigene Geschichte mit KI erlaubt, Schablonen/Massenware und wiederholte leidende Tiere nicht. Beispiel Verdienst: 9 Mio. aktive Aufrufe = ca. 2.600 $ (ein Reddit-Creator, Cartoon Brew).
- F34-F42 laut Upload-Thread auf allen vier Plattformen geplant (auch IG). Feste Zeiten ab F34: TT 9:00, YT + IG 10:00, FB 19:00. TikTok-Zeittest beendet (Maurice). Keine Upload-Erinnerungen für diese Folgen mehr geben.

### Update 2026-12-27 20:55 (Komplettabgleich)
- 33 Folgen (F09 fehlt), 126 Zeilen, 2.354.068 Aufrufe (+389.897, davon F33 262.703, F34 85.301). YT 2.690 Abos (+394), TT 501 (+64), IG 155 (+13), FB 4 (nicht neu gelesen).
- 26.12. = Rekordtag YT: 473.193 Aufrufe, +586 Abos. 27.12. bis 20:55 gerechnet ~164K. YT-Tageswert 23.12. von YouTube korrigiert (186.383 auf 185.517).
- F34 „Was wäre wenn“: YT 80.824 in 10,9 h (zweitstärkster Start), Ø 38 von 48 s, 71,8 % bleiben, aber nur 0,10 % Shares. Der Schub kam erst nachmittags (14:08: 8.785). TT nur 930 in 12 h, IG 3.460 in 11 h.
- WIDERLEGT: F33 zieht F24 mit. F24 nur +3.432 in 24 h (davor +12.376).
- YPP: 997.930 aktive Aufrufe (56,4 % aller, eigene Summe), Studio 434.993 (Stand 22.12.). Zieltage unverändert gerechnet: 3 Mio. vorsichtig 16.2., realistisch 24.1., optimistisch 16.1.; 10 Mio. realistisch Anfang Mai; 20 Mio. realistisch Ende August 2027.
- TikTok ganz_gesehen für neue Folgen nur mit dem vollen Satz an type_requests (inkl. video_traffic_source_percent_realtime), sonst 0. Prognosen F37-F42 ergänzt.

### Update 2026-12-28 20:53 (Komplettabgleich)
- 35 Folgen (F09 fehlt, neu F35 und F44), 134 Zeilen, 2.642.694 Aufrufe (+288.626). YT 2.021.045 (+251.632, erstmals über 2 Mio.). YT 2.977 Abos (+287), TT 522 (+21), IG 167 (+12), FB 4 (nicht neu gelesen).
- F35 Braunes Rauschen: YT 93.033 in 10,9 h (zweitstärkster Start), 74,7 % bleiben, IG 9.268, TT 1.155.
- F44 Katze: YT 8.238 in knapp 3 h, 3,07 % geteilt (höchster Anteil, noch früh), IG 4.640. Start abends 18 Uhr, zweites Video am Tag.
- F34 bei 162.719 (35 h), Shares nur 0,08 %. F33-Welle ebbt ab: YT +48.982 (gestern +178.274), TT +18.937.
- Tageswerte 27.12.: YT 234.189 Aufrufe, +320 Abos; TT 81.152. YT korrigierte den 24.12. von 125.500 auf 125.137. 28.12. bis 20:53 gerechnet ~182K.
- YPP: 1.133.467 aktive Aufrufe (56,1 % aller, eigene Summe). 3 Mio. vorsichtig 14.2., realistisch 23.1., optimistisch 16.1.; 10 Mio. realistisch 5.5.; 20 Mio. realistisch 27.8.2027.
- F01-Instagram nicht mehr in der 28-Tage-Liste von Meta, alter Wert bleibt stehen. F43 läuft 29.12., F36 jetzt 5.1.

### Update 2026-12-30 00:18 (Komplettabgleich für den 29.12.)
- 37 Folgen (neu F43, F45), 142 Zeilen, 3.535.889 Aufrufe (+893.195 seit 28.12. 20:53). YT 2.682.091, TT 630.786, IG 214.851, FB 8.161. YT 4.397 Abos, TT 961, IG 193.
- 29.12. 0-24 Uhr: ca. 828K Aufrufe (YT 605K, TT 196K, IG 26K), YT +1.368 Abos, TT +432, IG +17 (jeweils gegen 28.12. 23:46). Bester Tag bisher.
- F44 Katze: YT 337.760 in 30 h, +1.166 Abos, 2,89 % geteilt; TT 185.139 (Welle 9-14 Uhr am Folgetag), IG 21.712.
- F45 Hund und Katze: YT 121.619 in 6,3 h, 0,10 % geteilt, TT 364. F43 Alkohol: YT 79.856 in 14,3 h, 0,22 % geteilt, TT 1.676.
- YPP: 1.504.451 aktive Aufrufe (eigene Summe, 50 %). 3 Mio. vorsichtig 7.2., realistisch 13.1., optimistisch 8.1.; 20 Mio. realistisch Ende Juni 2027 (Median der letzten 10 Tage 172K/Tag, +20 %/Monat).
- Tageswerte 28.12. (9 bis 9 Uhr): YT 319.244, +469 Abos; TT 21.108; IG 27.052; FB 590.

### Update 2026-12-30 23:50 (Komplettabgleich für den 30.12.)
- 39 Folgen (neu F37, F48), 150 Zeilen, 4.222.414 Aufrufe (+686.525 seit 0:18 Uhr). YT 3.244.284, TT 733.338, IG 236.264, FB 8.528. YT 5.268 Abos, TT 1.208, IG 209.
- 30.12. 0-24 Uhr: ca. 693K Aufrufe (YT 568K, TT 103K, IG 21K), YT +871, TT +247, IG +16 (seit 0:18 Uhr).
- F37 Silvesternacht: YT 247.865 in knapp 14 h, 0,63 % geteilt, 64,0 % bleiben. F48 Kaninchen: YT 28.675 in knapp 6 h, 1,47 % geteilt, 3,29 % Likes. F44 gesamt 700.178.
- YPP: 1.801.791 aktive Aufrufe (eigene Summe, 60 %). 3 Mio. vorsichtig 29.1., realistisch 12.1., optimistisch 7.1. Studio 635.717 (Stand 25.12.).
- Die 2-Faktor-Anmeldung steht in Studio nicht mehr unter den Voraussetzungen (30.12.).
- Tageswerte 29.12.: YT 568.507, +1.235 Abos; TT 258.361, +430; IG 21.634, +20; FB 447.

### Update 2027-01-01 02:05 (Komplettabgleich für den 31.12.)
- 41 Folgen (neu F38, F46), 158 Zeilen, 4.763.112 Aufrufe (+540.698 seit 30.12. 23:50). YT 3.689.945, TT 812.454, IG 251.635, FB 9.078. YT 5.893 Abos, TT 1.420, IG 220.
- 31.12. 0-24 Uhr (geschätzt): ca. 475K Aufrufe (YT 385K, TT 75K, IG 15K), ca. +740 Abos. Gemessen +848 in 26 h.
- F46 Katzenbauch: YT 111.668 in 8 h, 0,41 % geteilt, 72,1 % bleiben. F38 Besuch: YT 77.225 in 16 h, 0,13 % geteilt, 76,0 % bleiben. F44 gesamt 839.549.
- YPP: 2.050.767 aktive Aufrufe (eigene Summe, 68 %). 3 Mio. vorsichtig 25.1., realistisch 10.1., optimistisch 7.1. Studio 908.602 (Stand 26.12.).
- Tageswerte 30.12.: YT 589.638, +864 Abos; TT 132.641, +254; IG 23.217, +19; FB 357.
- Schon benutzter Vergleich: Metricool rund 16 s je Short (über shortimize.com). Motivation: fünf Wochen seit dem ersten Video.

### Update 2027-01-02 00:05 (Komplettabgleich für den 1.1.)
- 43 Folgen (neu F39, F49), 166 Zeilen, 5.208.046 Aufrufe (+444.934 seit 1.1. 2:05). YT 4.118.466, TT 819.091, IG 260.987, FB 9.502. YT 6.370 Abos, TT 1.425, IG 222.
- 1.1. 0-24 Uhr (geschätzt): ca. 504K Aufrufe (YT 486K, TT 7K, IG 10K), ca. +540 Abos. Gemessen +484 in 22 h.
- F46 Katzenbauch gesamt 349.988 (YT 343.870 in 30 h, 0,42 % geteilt, 73,6 % bleiben, +469 Abos). F39: YT 106.788 in 14 h, 0,15 % geteilt. F49: YT 7.465 in 6 h. TikTok-Welle von F44 vorbei.
- YPP: 2.292.905 aktive Aufrufe (eigene Summe, 76 %). 3 Mio. vorsichtig 20.1., realistisch 9.1., optimistisch 6.1. Studio 1 Mio. (Stand 27.12.).
- Tageswerte 31.12.: YT 427.306, +599 Abos; IG 11.525, +8; FB 498. TikTok 31.12. fehlte noch.
- Schon benutzter Vergleich: 1of10, übliche Aufrufe je Short 1.500 bei 10K Abos (eigener Median 11.900). Motivation: was nach Silvester bleibt, 5 Mio.

### Update 2027-01-02 21:00 (Abend-Check)
- 45 Folgen (neu F40, F47), 174 Zeilen, 5.465.539 Aufrufe (+257.493 seit 0:05). YT 4.366.778, TT 821.939, IG 267.051, FB 9.771. YT 6.623 Abos (+253), TT 1.426, IG 227.
- F40: YT 174.991 in 11 h, 76,8 % bleiben, 0,10 % geteilt, +165 Abos. F47: YT 22.901 in knapp 3 h, 68,6 % bleiben. F46 nur noch +19.030.
- Heute YT: 0,13 % geteilt, 1,67 % Likes. Eigener Schnitt 0,64 % / 1,97 %.
- YPP: 2.428.399 aktive Aufrufe (eigene Summe, 81 %). 3 Mio. vorsichtig 18.1., realistisch 9.1., offiziell etwa 5 Tage später. Studio 1,2 Mio. (Stand 28.12.).
- Tageswerte 1.1.: YT 389.668, +447; TT 10.024, +10; IG 8.701, +1; FB 428. TikTok 31.12. nachgetragen: 87.880, +198.
- Schon benutzt: vidIQ-Studie (20,9 % der Shorts neuer Kanäle über 10.000 in 30 Tagen; eigene 24 von 24). Motivation: 15 von 24 über 100.000, normales Hundeproblem zieht. Tipp: Themen ab 6.1. aussuchen.
