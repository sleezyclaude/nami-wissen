# Nami-Wissen (Projekt A, 2D)

Das Gedächtnis des Kanals **„Nami | Alles über Hunde“** (TikTok @itsnamitheshiba, Instagram itsnamitheshibaa, YouTube, Facebook).
Hier steht jede Regel, jede Entscheidung von Maurice und jede Lehre aus 28 Folgen, sortiert nach Thema.
Das pausierte 3D-/Blender-Projekt liegt bewusst NICHT hier, sondern im eigenen Repo `nami-3d-archiv`.

## So benutzt du dieses Repo (für jede neue Claude-Sitzung)
1. Vor jeder Arbeit: diese Datei + `regeln/00_PFLICHT_KURZFASSUNG.md` lesen.
2. Vor einer neuen Folge: `quellen/studio/CHECKLISTE_2D.md` (verbindliche Produktions-Checkliste) Punkt für Punkt.
3. Thema-Fragen: passende Datei in `regeln/` lesen.
4. Nach jeder Folge / jeder neuen Entscheidung von Maurice: Regel in der passenden Datei ergänzen (mit Datum + Grund), Folge in `folgen/FOLGEN_LOG.md` eintragen, `CHANGELOG.md` eine Zeile.
5. Bei Widerspruch gilt: neueste datierte Aussage von Maurice > Checkliste > ältere Regeln. Veraltete Regeln werden durchgestrichen, nicht gelöscht.

## Inhalt
| Ordner | Was |
|---|---|
| `regeln/` | Alle Regeln nach Thema (Kanal, Themen, Skript, Stimme, Nami, Bild/Animation, Untertitel/Zonen, Sound, QA, Cover, Posting, Extras, TikTok-Fassungen) |
| `folgen/FOLGEN_LOG.md` | Jede Folge F01-F28: Thema, Hook, Stand, Ordner, Lehren |
| `analytics/` | Lehren aus den Zahlen + Rohdaten (CSV, STATISTIK.md) |
| `technik/` | 2D-Pipeline, Werkzeuge, Zugänge, Fallstricke |
| `offen.md` | Offene Punkte, laufende Tests, Ideen |
| `quellen/` | Original-Dokumente (Checkliste, Storytelling-Standard, Pausen-Standard, Thumbnail-Stil, IG-Audit, Charakter-Doku …) |
| `code/` | Sicherung des Produktionscodes: `studio-lib/` (dog.ts = Nami-Rig, fx2d.ts, look.ts …), Vorlage F28, QA-Skripte |

## Wo die Dateien liegen
- Projektordner (Cloud): `/mnt/project-files/` → Videos `videos/NN-name/`, Studio `studio/`, Recherche `research/`, Sound `sound/`.
- Maurices Mac: Ordner wird im Thread „Nami-Ordner auf dem Mac einrichten“ eingerichtet (fertige Videos + Thumbnails).
- Transfer PC↔Cloud: Repo `sleezyclaude/nami-transfer` (nur Dateien, kein Wissen).

Stand: 16.12.2026.
