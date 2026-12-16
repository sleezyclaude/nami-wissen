# Werkzeuge, Zugänge, Abläufe (ohne Passwörter)

## Cloud-Netz
- Erlaubt u. a. GitHub, npm, PyPI, api.elevenlabs.io, elevenlabsusercontent.com, *.r2.cloudflarestorage.com (WoopSocial-Upload). Gesperrt: YouTube, TikTok, Hugging Face, Google, Poly Haven, jsdelivr.

## Connectors
- **ElevenLabs**: Stimme (`creative_generate_speech`, Eleven v4), Scribe-Wortzeiten, SFX, Musik (`creative_generate_in_flow`). Starter-Abo 30k Zeichen/Monat.
- **WoopSocial**: Instagram posten + Kontowerte (siehe Posting-Regeln).
- **Claude Artifacts / Docs**: Cockpit, Dashboard, Konzept-Docs.

## Maurices Rechner
- **Mac**: Chrome mit Claude-Erweiterung: „Browser 1“ = Nami-Profil (eingeloggt bei YT Studio, TikTok Studio, Instagram, Facebook), „Browser 2“ = Wie-tickst-du. Freigegebene Ordner: ~/Downloads, ~/Desktop/Nami. Eingebauter Claude-Browser ist bei ElevenLabs + Instagram eingeloggt.
- **Windows-PC** (Ryzen 7 9800X3D, RTX 4070): per Remote Control, Ordner `C:\Users\mauri\Desktop\Claude`. Storytelling-Analysekette `Nami-Storytelling\` (yt-dlp, WhisperX, Parselmouth, PySceneDetect, `script_check.py`, `retention.py`). Blender → nur 3D-Archiv.
- Transfer PC↔Cloud: Repo `sleezyclaude/nami-transfer` (PC → `to-claude/<datum>_<name>/`, Cloud → `to-pc/<name>/`, Dateien < 95 MB).

## Skills (Kopien in `/mnt/project-files/skills/`)
claude-video-vision (watch.sh, Pflicht-Selbstcheck) · instagram-skill (IG-Check) · emilkowalski (Easing) · motion-design (LottieFiles, nur Markdown) · find-skills · cartoon-3d-short (alt). In neuem Container ggf. neu installieren.

## Browser-Abläufe (Kurz)
- YT Studio: Shorts-Liste `studio.youtube.com/channel/<id>/videos/short`; Video-Analytics per iframe; Erweiterter Modus `…/explore?…&dimension=VIDEO|DAY`; Abo-Zahl vom Kanal-Dashboard. Einplanen: Entwurf bearbeiten → Playlist „Nami erklärt..“ → nicht für Kinder → Uhrzeit per Item-Klick.
- TikTok Studio: `/tiktokstudio/content`, `/tiktokstudio/analytics/<id>`; Zeitplan über `button.TimePicker__item`, KI-Schalter an.
- Facebook über Meta Business Suite (Instagram dort abhaken, Untertitel-Checkbox aus).
- Retentionskurven: YT Studio Engagement-Tab, SVG-Pfad auslesen.
