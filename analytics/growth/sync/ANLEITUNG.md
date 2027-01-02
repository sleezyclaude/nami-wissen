# Täglicher Abgleich „Nami: Analytics & Growth“ (seit 23.12.2026)
Nur lesen, nie etwas an Posts oder Konten ändern. Chrome-Profil Nami: deviceId 632c0131-6e94-49cc-9211-98b6a1584d9c (nie ea718ed7).
Rohdaten je Lauf in `sync/<JJJJ-MM-TT_HHMM>/`, Muster: Ordner `2026-12-23_2120` (Dateiformate dort ansehen). JS-Ausgabe: Zeilen unter 950 Zeichen als Array zurückgeben, keine URLs.

1. **YouTube** Studio `/channel/UCfzsZx703LRhQbsCjiEtA7Q/videos/short` (2 Seiten, `#navigate-after`): ids, Kommentare. Je Video versteckter iframe `/video/<id>/analytics/tab-overview/period-default` und `tab-interest_viewers/period-default`, höchstens ~20 Videos je Tab-Ladung (danach friert der Tab ein, Seite neu laden). Text: Aufrufe, Wiedergabezeit, Abonnenten, Einzelne Zuschauer, Engaged Views, Ø Dauer, Likes, Geteilte Inhalte, „Bis zum Ende angesehen“ (= angesehen statt weggewischt). Kurve: `path.line-series`, dessen SVG-Ticks `%` enthalten; Prozent = max*(1-y/Höhe), je Sekunde interpolieren. Zeilenformat yt.txt: id|Länge|Aufrufe|h|Abos|Zuschauer|Engaged|Ø m:ss|Ø%|Likes|Shares|bleiben|Feed%|neu%|Sek|Kurve. CTR: Kanalanalyse 28 Tage → Karte „Abonnenten“ anklicken → Tabelle (Klickrate) + Tagesdiagramm Abos. Aufrufe je Tag: Diagramm der Übersicht (Summe muss der Gesamtzahl entsprechen).
2. **TikTok** Studio `/tiktokstudio/analytics/<id>`: die Seite ruft `/aweme/v2/data/insight/` mit `type_requests` auf. Dieselbe Adresse (aus performance.getEntriesByType('resource')) mit fetch und anderer aweme_id lesen: video_info, video_retention_rate_realtime (Kurve je Sekunde), video_per_duration_realtime, video_finish_rate_realtime, video_total_duration_realtime, video_new_followers, video_traffic_source_percent_realtime; `video_uv` = Reichweite. Tageswerte auf `/analytics/overview`: vv_history, reached_audience_history, like/comment/share_history, follower_num_history, net_follower_history mit days:N,end_days:1 (letzter Wert = gestern). Neue Folge: Zeile „Fxx <id>“ in tt_ids.txt.
3. **Instagram + Facebook** Meta Business Suite `/latest/insights/content` (innere Tabelle scrollen): meta.txt, I = Facebook, i = Instagram; Spalten Aufrufe|Reichweite|Betrachter|Interaktionen|Likes|Komm|Geteilt|Gespeichert|Follower|Dauer|Ø s. F15 lief auf FB doppelt (F15a, F15b). Tageswerte exakt als versteckte Tabelle im Seitentext von `/latest/insights/results?...&platform=Instagram|Facebook` (Zeile „Primary“).
4. Neue Folge zuerst als Zeile je Plattform in videos.csv (Folge, Titel, Format, Datum, dauer_s, im_schnitt=ja), dann `python3 sync.py <Rohdatenordner> "<JJJJ-MM-TT HH:MM>"`. Das Skript sichert vorher, überschreibt nie mit leeren Werten und hängt jede Messung in verlauf.csv an.
5. kanaele.csv (vorher = Stand vom Vortag) und follower.csv. tagesanalyse.json: Einträge mit neuem Datum ANHÄNGEN (id, datum, art Auffälligkeit|Vorschlag, plattform, punkt, beleg), jede Zahl aus den Dateien belegt.
6. Dateien per upload_asset hochladen, datasets/<id> (update, ifVersion): videos, kanaele, verlauf, tageswerte, bindung, follower_verlauf, tagesanalyse, bei Bedarf prognosen/nextmoves. Seite files/index.html nicht anfassen (Kopie: dashboard_index.html, davor: dashboard_index_v4_vorher.html).
7. iPhone-Widget (data.json) mitziehen, Repo-Spiegel, analytics_memory.md.
Fehlt der Browser (Mac aus): nichts erfinden, kurz sagen; am nächsten Tag holen die Tageswerte den verpassten Tag nach.

**Erprobt 24.12. (gesamter Abruf ~10 Min.):**
- YouTube: Skript in `sync/yt_scrape.js` (15 Videos je Tab-Ladung, Ergebnis in sessionStorage.nm). Je Video ~4 s.
- TikTok: ein einziger Aufruf je Video liefert alle Typen samt `video_uv`. Ist video_uv viel kleiner als die Aufrufe oder „neue Follower“ plötzlich 0: Fehlwert, weglassen.
- Meta: „Mittwoch“ endet nicht auf „tag“ (Datum per /^(\S+tag|Mittwoch), /). Instagram-Ergebnisse haben auch „Neue Follower“ je Tag. Storys/Textposts nicht übernehmen.
- Follower live: YT Kanalanalyse „Abonnenten insgesamt“, TT Profilseite followerCount, IG Profilseite.

**Ergänzt 25.12.:**
- YouTube-Skript erst fertig laufen lassen (window.done=1), bevor der Tab weiterleitet. Im Hintergrund braucht es ~8 s je Video.
- TikTok „neue Follower“ neuer Folgen steht unter realtime_new_followers. Leere Kurve in tt.txt ist erlaubt, dann bleibt die alte Kurve stehen.
- Tageswerte YouTube aus dem Diagramm: Wert = Achsenmaximum*(1-y/271), Summe muss die 28-Tage-Gesamtzahl der Tabelle ergeben.

**Ergänzt 26.12.:**
- YouTube: höchstens ~16 Videos mit Kurve je Tab, danach neuen Tab öffnen (zweiter Lauf im selben Tab friert ein). Ältere Folgen ohne Kurve lesen, die alte Kurve bleibt stehen.
- TikTok: lange Schleifen laufen nach dem 45-s-Limit im Hintergrund weiter, Ergebnis in window.O ablegen und später lesen. `video_uv` einzeln anfragen (type_requests [{insigh_type:'video_uv',aweme_id}]). `unique_viewer_num` gilt fürs ganze Konto, nicht je Video. Ganz neue Folgen haben noch keine Reichweite (status 2).
- Meta: Liste in 350-px-Schritten scrollen (600 überspringt Zeilen).
- CTR nur über Kanalanalyse, Karte „Abonnenten“, nicht über die Explore-Adresse.
- Tageswerte YouTube: YouTube korrigiert ältere Tage leicht; Summe des Diagramms prüfen und geänderte Tage mitschreiben.

**Ergänzt 27.12.:**
- TikTok: `video_finish_rate_realtime` liefert bei neuen Folgen 0, wenn wenige Typen angefragt werden. Immer den vollen Satz anfragen; neue Follower = `video_new_follower_realtime` (Antwort in realtime_new_followers), Reichweite = `video_uv` einzeln.
- Browser: nach navigate einen neuen Aufruf starten, im selben browser_batch geht nichts mehr. Zwei YouTube-Tabs parallel (15 mit Kurve, 18 ohne) dauern ~4 Min.
- Klickrate: Text von `yta-explore-table` lesen (Spalte ganz rechts).

**Ergänzt 28.12.:**
- Studio-Liste (`ytcp-video-row`) zeigt je Short Aufrufe, aktive Aufrufe und Kommentare direkt. Neue TikTok-Ids stehen in `/tiktokstudio/content` (scrollen).
- Folgen, die älter als 28 Tage sind, fallen aus der Meta-Liste (F01-Instagram): alten Wert stehen lassen, nicht als Lücke werten.
- Kurven nur für die neuesten 2-3 Folgen neu schreiben, ältere ändern sich kaum.

**Heute 0-24 Uhr (Maurice 28.12.):**
- YouTube-Tageswerte = 9 bis 9 Uhr Berliner Zeit. „Heute“ deshalb aus dem 48-Stunden-Diagramm der Kanalübersicht: Balkenhöhen aus den Pfaden (`95v-<Höhe>`, je +1), Anteil ab dem 0-Uhr-Balken (letzter Balken = laufende Stunde) mal 48-Stunden-Summe.
- TikTok-Abos: jetzt minus letzter Wert aus follower_num_history. YouTube/Instagram-Abos ab Mitternacht gibt es nicht genau, gerundet angeben.
- Bewertung auf YouTube, abgeleitet aus den eigenen Folgen. Geteilt: unter 0,2 % schwach, 0,2-0,5 % normal, 0,5-1 % gut, über 1 % Spitze. Likes: unter 1,7 % eher schwach, 1,7-2,5 % normal, 2,5-3,5 % gut, darüber Spitze.

**Ergänzt 29.12.:**
- Abo-Zuwachs 0-24 Uhr geht genau, wenn kurz vor oder nach Mitternacht der Live-Stand gelesen wird. 28.12. 23:46: YT 3.029, TT 529, IG 176. 30.12. 00:18: YT 4.397, TT 961, IG 193. Diese Stände jeden Abend hier oder in follower_verlauf.csv sichern.
- Wechsel auf einen Tab mit anderer Seite: Der erste Aufruf wird abgelehnt, derselbe Aufruf direkt danach geht durch. Deshalb je Tab nacheinander arbeiten.
- TikTok `realtime_video_view_history` liefert Aufrufe je Stunde (zählt mehr als die öffentliche Zahl, nur für den Verlauf nutzen). Reichweite von F33 und F44 war am 30.12. unplausibel und wurde weggelassen.

**Ergänzt 30.12.:**
- Studio zeigt „Du bist nicht berechtigt“: In YouTube ist ein anderes Konto aktiv. Kontomenü > Konto wechseln > „Nami“ (schon angemeldet, kein Passwort). Danach alle Studio-Tabs neu laden.
- Browser nicht in der Liste, Mac aber an: Chrome ist wohl geschlossen. Über die Gerätetools öffnen (Freigabe nötig) und 20 s warten.
- YouTube je Tab wirklich nur 15 Videos, beim 18. fror der Tab ein. Nach dem Neuladen steht das Bisherige noch in sessionStorage.
- 0-24-Uhr-Balken: Position (x-3,244)/6,4116 = Stunde 0-47, fehlende Balken zählen als 0. Stunde 24 = 0 Uhr heute. Gegenprobe: Gestern muss zum letzten Bericht passen (602K gegen 605K).
- Stand 30.12. 23:50: YT 5.268, TT 1.208, IG 209.

**Ergänzt 1.1.2027:**
- Abgleich nach Mitternacht: Im 48-Stunden-Diagramm ist der letzte Balken die laufende Stunde. Balken der Reihe nach zählen (immer 48), nicht über die x-Position. Gestern = die 24 Balken vor 0 Uhr. Gegenprobe: gestern + heute muss zur Summe der Einzelvideos passen (443K gegen 446K).
- Die Studio-Videoliste hinkt Stunden hinterher (F46 69.055 statt 111.668). Immer die Einzelseite nehmen.
- Stand 1.1. 02:05: YT 5.893, TT 1.420, IG 220.

**Ergänzt 2.1.2027:**
- Meta zeigt Daten aus dem Vorjahr als „31.12.2026“ ohne Wochentag und Uhrzeit. Datums-Muster um `^\d\d\.\d\d\.\d{4}` erweitern, Zuordnung über den Titelanfang.
- TikTok liefert einzelne Videos manchmal mit 0 Aufrufen (Abruffehler, F44 und F23). Solche IDs einzeln noch einmal abrufen, nie die 0 übernehmen.
- TikTok-Tageswerte kommen teils erst 2 Tage später, deshalb immer days:4 abrufen.
- Neue TikTok-IDs stehen auf /tiktokstudio/content. F40 7723728248252730646, F47 7724515276053646614, F41 7723728852878445846, F42 7723730224285846806, F36 7724129131801136406.
- Stand 2.1. 00:05: YT 6.370, TT 1.425, IG 222.

**Ergänzt 2.1. abends:**
- Neue Follower YouTube je Tag: Gesamtzahl der 28-Tage-Tabelle minus Summe der schon gespeicherten Tage (die Kurven dort gelten je Video).
- TikTok: nur mit video_traffic_source_percent_realtime in der Anfrage stimmt die Quote „ganz gesehen“, sonst kommt 0.
- meta.txt: Facebook-Zeilen ändern sich nach dem ersten Tag kaum, IG fällt nach 28 Tagen heraus (jetzt F01-F08). Neue Folgen legt das Skript nur an, wenn die Zeilen vorher in videos.csv stehen.
- Stand 2.1. 21:00: YT 6.623, TT 1.426, IG 227.
