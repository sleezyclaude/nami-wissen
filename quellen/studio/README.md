# Nami Studio-System (ab 13.12.2026, ab F23 Pflicht)
Bibel (Bestandsaufnahme, Plan, Roadmap): https://claude.ai/artifact/RVFcmxqFGQ3tLayemzenA1
- IDENTITY_LOCK.md + identity/: gesperrtes Design, `bash identity/identity_check.sh [dog.ts]` vor jedem Render.
- lib/dog.ts, lib/toon.ts: kanonische Nami (= F19-F22). Design nie ändern.
- lib/look.ts: Licht-Presets (coolDay, blueHour, night, warm, alarm, science). LK_set (gradet NUR die Kulisse), LK_char (Nami mit Rück-Licht-Halo + Formlicht, ohne Umfärben), LK_contact, LK_dust, LK_fg (Vordergrund-Unschärfe), LK_finish (Glow, Staub, Vignette).
- lib/perform.ts: PF_init(DUR, SH), PF_stress(WORDS), PF_apply(o, t, {emo, antic}) = Atmung, Blinks, Sakkaden, Betonung, Nachschwingen.
- qa/studio_qa.py video.mp4 outdir: 22 Prüfungen + sheet.jpg + shots.jpg; qa/scorecard.md = 12-Punkte-Bewertung je Runde (mind. 3 Runden).
Einbau in eine Folge (Vorlage F22-Test, /root/st, flüchtig):
1. look.ts + perform.ts in die Concatenation nach p_people.ts einhängen (build-Skript).
2. bg3: `const cv = LK_set(render3D(set, c, layer), "set_" + layer);`
3. drawN: LK_contact + PF_apply(f.o, T_NOW, PF_MOOD) + LK_char(g, bbox, size, g2 => nami(g2, o, at)).
4. renderShot: `LK_use(preset); T_NOW = t;` vor dem Shot, statt grade()/nightGrade() am Ende `LK_finish(g, t)`.
5. Vor (window).N6: `PF_init(DUR, SH); PF_stress(WORDS);`
Achtung Renderzeit: Studio-Look (3D + LK) ca. 1,9 s/Frame/Worker bei S=2 -> 40 s Video ≈ 40 Min mit 4 Workern.
Verworfen: harter Rim-Lichtrand per Silhouetten-Versatz (gab glasige Striche an Nahtstellen der Figur). Jetzt weicher Halo hinter Nami.
Backup vor Studio: /mnt/project-files/backups/2026-12-13_vor-studio/

## Trennung 14.12.2026
Alles zu Blender/3D liegt ab jetzt in `/mnt/project-files/projekt-b-blender/` (Projekt B). `studio/` und `videos/` gehören zu Projekt A (2D) und werden von Projekt B nicht verändert.
