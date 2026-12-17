# MASTER_CONTENT_RULES – verbindlich für Titel, Beschreibungen, Hashtags (und für START UPLOAD)

Version 1 · 17.12.2026 · Ort: `Desktop/Nami/CONTENT_INTELLIGENCE/` (Spiegel: Repo `sleezyclaude/nami-wissen`, Ordner `content-intelligence/`).
Details: TITLE_RULES.md · DESCRIPTION_RULES.md · HASHTAG_DATABASE.md · CREATOR_ANALYSIS.md.

## A. Für den Upload-Agenten (START UPLOAD)
1. **Metadaten-Quelle pro Folge:** zuerst `Folgen/NN-thema/TEXTE_OPTIMIERT.md`. Gibt es sie nicht, `TEXTE.md` nehmen und nach diesen Regeln prüfen (nicht frei neu erfinden).
2. **Originale nie überschreiben:** `TEXTE.md` bleibt unverändert. Optimierte Fassungen stehen nur in `TEXTE_OPTIMIERT.md`.
3. Pro Plattform den passenden Block nehmen (YouTube-Titel/Beschreibung/Hashtags, TikTok-Caption, Instagram-Caption, angepinnter Kommentar). Texte 1:1 einfügen, nichts kürzen außer wenn eine Plattform das Limit erzwingt.
4. **KI-Label immer an** (TikTok „KI-generiert“, Instagram „KI-Info“, YouTube „veränderte/synthetische Inhalte“, falls gefragt).
5. **Nie dieselbe Datei doppelt posten.** Folgen mit „Status: bereits veröffentlicht“ in TEXTE_OPTIMIERT.md nicht neu hochladen. Titel bereits veröffentlichter YouTube-Videos nur ändern, wenn Maurice das ausdrücklich freigibt (TikTok-Captions lassen sich nach dem Posten nicht ändern).
6. Zeiten: YouTube 10 Uhr, TikTok 18 Uhr, Instagram 19 Uhr (Test: mittags ~12 Uhr), Facebook 19 Uhr; Zeitzone Europe/Berlin.
7. Vor jedem Upload kurz prüfen: Titel ≤ 100 Zeichen (YT-Limit), IG ≤ 5 Hashtags, TikTok ohne #fyp, richtige Datei = Datei aus TEXTE_OPTIMIERT.md „Datei:“.

## B. Die 10 wichtigsten Optimierungsregeln (Priorität von oben nach unten)
1. **Video vor SEO:** Titel und Text sagen nur, was das Video zeigt. Keine erfundenen Zahlen, Studien oder Versprechen.
2. **Suchbegriff zuerst:** Die Worte, die eine Halterin tippt („Hund bettelt am Tisch“, „Silvester-Angst beim Hund“), stehen in den ersten 3–5 Wörtern von Titel und Caption-Zeile 1.
3. **Dann der Dreh:** Konter/Verbot/Fehler („Bitte nicht schimpfen“, „…macht es schlimmer“) oder Zahl. Das erzeugt den Klick, nicht ein zweiter Suchbegriff.
4. **Kurz:** YouTube-Titel 35–60 Zeichen (max. 65), 0–1 Emoji, max. 1 Wort in Großbuchstaben.
5. **Kein Vorwurf, keine Fakten-Listen, keine „wahre Geschichte/Studie“-Etiketten** im Titel (eigene Flops F04–F06, F13).
6. **Problem-Lösung zuerst:** Bei „Nami hilft“ stehen die 3 Schritte aus dem Video in der YouTube-Beschreibung („So hilfst du: 1. 2. 3.“).
7. **Hashtags: wenige und passend.** YT 3–4 (Thema zuerst, #shorts zuletzt), TikTok 3–4 ohne #fyp (mit #hundemama), Instagram 3–4 (#thema #hundewissen #hundeliebe #shibainu), IG-Caption kurz (< 200 Zeichen). Kombi-Vorlagen in HASHTAG_DATABASE.md.
8. **Plattform anpassen:** YouTube = Suche + Erklärung + Quellen; TikTok = Hook-Satz + Nutzen + Frage; Instagram = Hook in 125 Zeichen + „Schick das …“ + Frage.
9. **Eine Handlungsaufforderung:** eine Frage (+ IG „Schick das“). Kein Abo-Block. Im Video kein Aufruf vor 75 %.
10. **Eigenständig:** Muster übernehmen, nie fremde Titel/Beschreibungen. Titel vor dem Upload in der YouTube-Suche gegenprüfen.

## C. Regeln zum Erstellen neuer Metadaten (Ablauf)
1. Skript/Video lesen → Kernaussage in einem Satz, Format (Problem-Lösung / Fakt / Gefühl), Zielgruppe (Frauen 20–44 mit Hund, meist Alltag/Wohnung/Gassi).
2. Suchbegriff + Themen-Hashtag aus HASHTAG_DATABASE.md wählen.
3. 3–5 Titelvarianten nach TITLE_RULES.md (T1–T6), Prüfliste, die stärkste wählen; Varianten dokumentieren.
4. Beschreibung/Captions nach DESCRIPTION_RULES.md schreiben.
5. Qualitätskontrolle (alle Punkte „ja“): Titel passt exakt · weckt Interesse · Suchbegriff sinnvoll · Beschreibung natürlich · Hashtags thematisch und aktuell · kein Spam · Plattform berücksichtigt · nicht kopiert.
6. Als `Folgen/NN-thema/TEXTE_OPTIMIERT.md` speichern (nie TEXTE.md überschreiben) und im Repo spiegeln.

## D. Lernschleife (bei jedem Analytics-Update)
- 48 h und 7 Tage nach Release: Aufrufe, Bleiben-%, CTR (YT), Shares/Sends, Abos je Folge aus `analytics/analytics_memory.md` gegen die verwendete Titel-Formel (T1–T6) und Hashtag-Kombi stellen.
- Ergebnis als Zeile in Abschnitt E eintragen. Regeln, die zweimal widerlegt sind, durchstreichen (mit Datum), nicht löschen.

## E. Regel-Log
| Datum | Regel | Grund | Status |
|---|---|---|---|
| 17.12.2026 | #fyp/#viral aus TikTok-Captions entfernt | keine belegte Wirkung, Fachquellen raten ab | neu |
| 17.12.2026 | Suchbegriff zuerst + Konter (T1) als Standard für „Nami hilft“ | Konkurrenz-Gewinner + F07/F08/F23 | neu |
| 17.12.2026 | IG max. 5 Hashtags | Instagram-Limit seit 19.12.2025 | bestätigt |
| 17.12.2026 01:40 | TikTok-Kombi mit #hundemama statt #hundeverhalten; IG nur 3–4 Tags ohne #hundetraining/#hundeverhalten, Captions kurz | TikTok n=190 / IG n=75 eingeloggt gemessen (Korrelation) | neu, Test 2 Wochen |
| 17.12.2026 | F24-Titel geändert, weil fast gleicher Titel schon existiert | Eigenständigkeit | neu |

## F. Übersicht: optimierte Metadaten je Folge (Stand 17.12.2026)
Datei je Folge: `Folgen/NN-thema/TEXTE_OPTIMIERT.md`.

| Folge | YouTube-Titel (optimiert) | Status |
|---|---|---|
| F01 | Hund hat Kaugummi gefressen? „Zuckerfrei“ ist das Problem 🍬 (neu) | veröffentlicht (YT 29.11., TT 28.11.) |
| F02 | Jeder Shiba Inu stammt von nur 3 Familien ab 🐕 (neu) | veröffentlicht (YT 30.11., TT 28.11. beworben) |
| F03 | Warum legt dein Hund den Kopf schief? Forscher wissen es jetzt 🐶 (neu) | veröffentlicht (YT 30.11., TT 28.11.) |
| F04 | Dieser Hund lief 4.000 km allein nach Hause 🐕 (neu) | veröffentlicht (YT 30.11.) |
| F05 | Dein Hund weint, wenn du nach Hause kommst 🥹 (neu) | veröffentlicht (YT/TT 01.12.) |
| F06 | Die Pfoten deines Hundes riechen nach Popcorn 🍿 (neu) | veröffentlicht (YT/TT 01.12.) |
| F07 | Hund zieht an der Leine? Hör auf, zurückzuziehen 🌳 (neu) | veröffentlicht (YT/TT 02.12.) |
| F08 | Schieb deinen Hund nicht weg, wenn er dich anspringt! 🐕 (unverändert) | veröffentlicht (YT/TT 03.12.) |
| F10 | Hund pöbelt an der Leine? Es liegt nicht an seinem Charakter 🐕 (neu) | veröffentlicht (YT/TT 03.12.) |
| F11 | Das macht dein Hund, während du schläfst 🌙 (unverändert) | veröffentlicht (YT/TT 04.12.) |
| F12 | Du nimmst dein Handy überallhin mit. Deinen Hund nicht? 🐾 (unverändert) | veröffentlicht (YT 05.12., TT 04.12.) |
| F13 | Hund jagt Hasen? Ruf ihn schon beim Fixieren 🐇 (neu) | veröffentlicht (YT/TT 06.12.) |
| F14 | Dein Hund hat dir längst verziehen 🥺 (unverändert) | veröffentlicht (YT/TT 07.12.) |
| F15 | Was dein Hund macht, wenn du weg bist 🚪🥺 (unverändert) | veröffentlicht (YT/TT 08.12.) |
| F16 | Dein Hund versteht im Schnitt 89 Wörter 🤯 (neu) | veröffentlicht (YT/TT 09.12.) |
| F17 | Dein Hund merkt, wer gemein zu dir ist 🥺 (unverändert) | veröffentlicht (YT/TT 10.12.) |
| F18 | Ältester Hund der Welt: Es war kein Chihuahua 🎂 (neu) | veröffentlicht (YT/TT 11.12.) |
| F19 | Dein Hund streckt sich vor dir? Das heißt es wirklich 🥹 (neu) | veröffentlicht (YT/TT 12.12., IG Nacht-Version 12.12.) |
| F20 | Hund eifersüchtig? Es reicht schon, wenn er es sich vorstellt 😅 (neu) | veröffentlicht (YT/TT 13.12.) |
| F21 | Du gibst ihm deine Nummer nur wegen seinem Hund 😳 (unverändert) | veröffentlicht (YT/TT/IG 14.12.) |
| F22 | Warum schläft dein Hund am Fußende? Nicht wegen dem Platz 🛏️ (unverändert) | veröffentlicht (YT/TT/IG 15.12.) |
| F23 | Darum bellt dein Hund, wenn es klingelt 🔔 (und „Pssst!“ macht es schlimmer) (unverändert) | veröffentlicht (YT/TT/IG 16.12.) |
| F24 | Silvester-Angst beim Hund? Trösten ist erlaubt 🎆 (neu) | geplant: 17.12.2026 (YT 10, TT 18, IG 19 Uhr) – vor Upload prüfen, ob schon gepostet |
| F25 | 3 Plätzchen sind Gift für deinen Hund 🍪 Nr. 1 sieht harmlos aus (neu) | geplant: 18.12.2026 – vor Upload prüfen, ob schon gepostet |
| F26 | Hund knurrt? Bitte nicht schimpfen 🐶 Sonst warnt er nicht mehr (neu) | geplant: 19.12.2026 – vor Upload prüfen, ob schon gepostet |
| F27 | Hund bettelt am Tisch? „Nur ganz selten“ ist das Problem 🎰 (neu) | geplant: 20.12.2026 – vor Upload prüfen, ob schon gepostet |
| F28 | Hund schnüffelt ewig? Bitte nicht wegziehen 👃 (neu) | geplant: 21.12.2026 (Termin nur vorgeschlagen) – vor Upload prüfen |
