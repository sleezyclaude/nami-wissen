# Retention-Auswertung Nami F01-F18 (13.12.2026)
Daten: echte Zuschauerbindungs-Kurven aus YouTube Studio (data/retention_nami_2026-12-13.psv), auf die Satz-Zeitachsen der Messkette gelegt (PC: tools\retention.py, studio\retention_auswertung.md, abfall_bilder_1-3.jpg). 17 Folgen mit Kurve, F19/F20 noch nicht verarbeitet.
GEMESSEN = Kurve + Satzzeiten. GESEHEN = Bilder an den 51 Abfallstellen. Korrelationen n=17 Folgen bzw. 399 Sätze (nicht unabhängig), unkorrigiert = Hinweise.

## 1. Kommentar- und Folgen-Aufrufe sind der größte Abspring-Moment (GEMESSEN)
Median-Abfall pro Satzfunktion im Mittelteil (alle Sätze −1,2 Punkte/s):
| Funktion | Punkte/s | n |
|---|---|---|
| **CTA (Schreib's mir / Folg mir)** | **−7,5** | 9 |
| Fakt/Studie | −1,7 | 21 |
| Nami-Ich-Satz | −1,5 | 31 |
| Szene | −1,1 | 265 |
| Schritt/Tipp | −0,9 | 21 |
| Frage | −0,9 | 37 |
| Ankündigung (Mitte) | −0,6 | 10 |
Größte Einzelabfälle: F18 bei 14 s "Wie alt ist deiner? Schreib's mir." −20/s · F06 bei 42 s "Folg deiner Nase. Und mir." −14/s · F17 bei 23 s "Schreib's mir" −10/s · F16 bei 6 s "Wie viele kennt deiner? Schreib's mir." −9/s · F15 bei 10 s "Schreib's in die Kommentare" −8/s.
**Damit ist die Regel vom 09.12. ("Kommentarfrage als Re-Hook um 0:15") durch die echten Kurven widerlegt.** Eine Frage an die Zuschauerin hält (−0,9), die Aufforderung zu schreiben nicht.

## 2. Sekunde 3-8 entscheidet (GEMESSEN + GESEHEN)
Jede Folge verliert dort 3-7 Punkte/s. Am stärksten bei: Meta-Kommentar ("Klingt erfunden? Dachte ich auch." F04; "Aber anders, als du denkst." F05), Ankündigung ("Und das ist erst der Anfang." F11; "Das Verrückteste kommt am Schluss." F16), abstraktem Prinzip (Kettensymbol F13), langsamem Szenenaufbau (F01), Stakkato (F18). Am flachsten (~−3/s): sofort eine konkrete Szene oder Punkt 1 (F07, F14, F06, F17).

## 3. Bild an Abfallstellen (GESEHEN, nur Hinweis)
Etwa 28 von 51 Abfall-Bildern: Nami frontal ohne Handlung. Flache Stellen: zwei Figuren in Handlung. Anteil an der Gesamtbildzeit nicht gemessen.

## 4. Folgen-Ebene (n 17, Spearman mit Ø angesehen %)
Dauer −0,60 (teils mechanisch; F10 mit 53 s trotzdem beste, 83 %) · Sprechtempo +0,64 · Kurzsatz-Anteil −0,62 · Tonhöhen-Spanne +0,58 · Frage-Anteil +0,50 · Bildbewegung −0,49 · Pausen −0,45 (p 0,07).
Ehrliche Einordnung Pausen: Nami pausiert in allen Folgen fast nie (0,04-0,13 s). Der Zusammenhang stammt aus einem winzigen Bereich und hängt mit der Länge zusammen. Er sagt nichts darüber, wie echte Regie-Pausen wirken. Das zeigt erst F23. Weil Länge negativ hängt: die ~4 s für die Pausen durch einen Satz weniger ausgleichen.
Innerhalb der Folgen kein Zusammenhang von Schnitt-im-Satz, Bildbewegung oder Pause mit der Kurve (rho ≈ 0).

## Konsequenzen für Skripte (in Standard und Prüfer übernommen)
1. Kein "Schreib's mir"/"Folg mir" vor 75 % der Laufzeit (Prüfer: ROT). Am Ende max. 1 Aufruf ≤ 2 s + Loop.
2. Sekunde 3-8: sofort konkrete Du-Szene. Kein Meta-Kommentar, keine Ankündigung, kein abstraktes Prinzip.
3. Fragen an die Zuschauerin ja (halten), Aufforderungen nein.
4. Kein Bild "Nami frontal ohne Handlung" an Wende- oder Erklärstellen.
5. Satz-Mix: Kurzsätze 25-50 %.
6. Prüfer-Score hängt mit Ø angesehen % zu rho −0,84 zusammen (in-sample, geschönt). Echter Test = nächste Folgen.
