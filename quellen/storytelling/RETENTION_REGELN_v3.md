# Retention-Regeln v3 (Kopie vom PC, 13.12.2026)
Original + automatischer Prüfer: Maurices PC, Nami-Storytelling\RETENTION_REGELN.md und tools\script_check.py (Ziel 0 ROT). Grundlage: 47 fremde Shorts, 19 Nami-Folgen gemessen, 17 Studio-Kurven Satz für Satz. Prüfer-Score hängt mit Ø angesehen % zu rho −0,84 zusammen (in-sample, also zu optimistisch).

R1 Länge 35-45 s (>45 GELB, >50 ROT). Ausnahme F10 (53 s, 83 %).
R2 Satz 1 ≤ 3 s, Du-Form oder Befehl, Verhalten/Fehler der Zuschauerin. Kein Einstieg über Dritte.
R3 Wende bis Sekunde 4.
R4 Kein Folgen-/Kommentar-Aufruf vor 75 % (ROT). Frage ja, "Schreib's mir" nein.
R4b Am Ende EIN Aufruf ≤ 2 s + max. 1 Loop-Satz, Pointe davor.
R5 Keine Ankündigung unter 8 s; in der Mitte nur, wenn das nächste Bild sie einlöst.
R6 Jeder Satz hat ein sichtbares Ereignis; max. 4 s ohne neues Bildereignis.
R7 Jede eingeblendete Zahl wird gesprochen, dieselbe.
R8 Pausen-Standard "Regie" (TEMPO 1,12, MAXP 0,35, gezielt 0,3-0,8 s). INFO ohne Pause ≥ 0,5 s an der Wende; GELB bei Pause > 1,0 s oder > 2 Pausen ≥ 0,6 s.
R9 25-50 % Kurzsätze (≤ 5 Wörter), Rest 7-14 Wörter.
R10 Ende: Pointe/Lösungsbild → CTA → Loop. "… denk dran" variieren.
R11 INFO: Schnitt mitten im Satz zeigt in Nami-Kurven keinen Effekt.
R12 Sekunde 3-8: kein Meta-Kommentar, keine Ankündigung, kein Stakkato. Sofort konkrete Du-Szene, Geschichte oder Punkt 1.

Bauplan ~40 s / ~120 Wörter: 0-3 Hook (Fehler, Ereignis ab Frame 0) · 3-5 Wende (Pause) · 5-8 sofort Inhalt · 8-15 Szene · 15-28 Warum + sichtbarer Beweis · 28-35 ein Trick, vorgemacht · 35-38 Pointe · 38-42 CTA + Loop (Endbild = Anfang, gelöst). Faktenlisten nur mit Rahmen (Krimi, Countdown, Sketch).
Ablauf: Entwurf scripts\<name>.txt → script_check.py (0 ROT) → Render durch Kette, --run → nach 48 h Kurve ins psv, retention.py.

Hinweis zur Forschung: R11 widerspricht dem Befund aus fremden Videos (Schnitt auf Ereignis). In Namis eigenen Kurven zeigt sich kein Effekt; Ereignis-Schnitte bleiben eine Stil-Empfehlung, keine Pflicht.
