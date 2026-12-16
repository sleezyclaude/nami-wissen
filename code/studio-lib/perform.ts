// ======================================================================================================
// STUDIO PERFORM v1 (13.12.2026): Namis Schauspiel-Ebene. Concatenable snippet (no imports).
// Needs from the scene head: WORDS ([text, t0, line, t1]), LINES, clamp, lerp, DogOpts.
// Ändert NIE das Design: es setzt ausschließlich vorhandene DogOpts-Regler (blink, look, lookY, brow, browTilt,
// tilt, sq, fold, ear, flap, tail). PF_apply(o, t) legt die Ebene über die Optionen einer Einstellung:
//   - Atmung (langsam, 0,3 Hz) statt Wackeln
//   - natürliche Lidschläge (unregelmäßig, 15 % Doppel-Blinks, Blink nach jedem Schnitt)
//   - Blicksprünge (Sakkaden): kurze Fixationen, schneller 50-ms-Sprung, nie Dauer-Gleiten
//   - Betonung: auf betonte Wörter Brauen-Akzent + kleines Nicken (Feder mit Überschwingen)
//   - Nachschwingen: Ohr-Flip und Halstuch folgen Kopfbewegungen 80-120 ms später (Follow-through)
//   - Vorausnahme vor Schreck/Freude: kurzes Ducken (Squash) vor dem Strecken (Stretch)
// Prinzipien aus skills/motion-design (Disney 12, emotion-mapping) und skills/emilkowalski (Easing).
// ======================================================================================================
const PF_r = (i: number) => { const s = Math.sin(i * 91.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
/** damped spring impulse response: 0 at t0, peaks ~ +1, settles with overshoot (f Hz, zeta damping) */
const PF_kick = (dt: number, f = 3.2, z = 0.32) => dt <= 0 ? 0 : Math.exp(-z * 2 * Math.PI * f * dt) * Math.sin(2 * Math.PI * f * Math.sqrt(1 - z * z) * dt);

/** blink times: irregular 2.2-5.0 s, some double blinks, plus one ~0.12 s after each cut */
let PF_BLINKS: number[] = [];
let PF_CUTS: number[] = [];
const PF_init = (dur: number, cuts: number[] = [], seed = 3) => {
  PF_CUTS = cuts.slice(); const b: number[] = []; let t = 0.7 + PF_r(seed) * 0.8, i = 0;
  while (t < dur) { b.push(t); if (PF_r(i * 5 + seed) < 0.15) b.push(t + 0.28); t += 2.2 + 2.8 * PF_r(i * 3 + seed + 1); i++; }
  for (const c of cuts) if (c > 0.2) b.push(c + 0.12);
  PF_BLINKS = b.sort((x, y) => x - y);
};
/** lid closure 0..1: fast close (60 ms), short hold, slower open (110 ms) = natural, not a symmetric wink */
const PF_blink = (t: number) => {
  let v = 0;
  for (const tb of PF_BLINKS) { const d = t - tb; if (d < -0.07 || d > 0.2) continue;
    const c = d < 0 ? 1 - Math.pow(-d / 0.07, 2) : d < 0.04 ? 1 : 1 - Math.pow((d - 0.04) / 0.16, 1.6); v = Math.max(v, clamp(c)); }
  return v;
};
/** saccades: hold a fixation 0.5-1.6 s, jump in 50 ms with ease-out; small range so she still "talks to you" */
const PF_gaze = (t: number, range = 0.35, seed = 7): [number, number] => {
  let t0 = 0, i = 0, prev: [number, number] = [0, 0], cur: [number, number] = [0, 0];
  while (true) {
    const hold = 0.5 + 1.1 * PF_r(i * 13 + seed);
    const nx = (PF_r(i * 17 + seed) - 0.5) * 2 * range * (PF_r(i * 19 + seed) < 0.45 ? 0.15 : 1); // 45 %: back to camera
    const ny = (PF_r(i * 23 + seed) - 0.5) * range * 0.6;
    if (t < t0 + hold) { const u = clamp((t - t0) / 0.05); const e = 1 - Math.pow(1 - u, 3); return [lerp(prev[0], cur[0], e), lerp(prev[1], cur[1], e)]; }
    t0 += hold; prev = cur; cur = [nx, ny]; i++; if (i > 400) return cur;
  }
};
/** stressed words: long or loud words (and numbers) get an accent; returns list of onset times */
let PF_STRESS: number[] = [];
const PF_stress = (words: [string, number, number, number][], every = 0) => {
  const out: number[] = []; let last = -9;
  for (const w of words) {
    const len = w[3] - w[1], txt = w[0].replace(/[^\p{L}\p{N}]/gu, "");
    const strong = len > 0.42 || /^[0-9]/.test(txt) || txt.length >= 9 || /!$/.test(w[0]);
    if (strong && w[1] - last > 0.9) { out.push(w[1]); last = w[1]; }
  }
  if (every > 0) for (let t = 0; t < 60; t += every) if (!out.some((x) => Math.abs(x - t) < 0.6)) out.push(t);
  PF_STRESS = out.sort((a, b) => a - b); return PF_STRESS;
};
/** emotion -> body: how much the tail wags, how lively the idle is (motion-design emotion-mapping table) */
const PF_EMO: Record<string, { wag: number; wagF: number; live: number; earBack: number }> = {
  joy: { wag: 0.45, wagF: 12, live: 1.2, earBack: 0 }, happy: { wag: 0.3, wagF: 9, live: 1, earBack: 0 },
  calm: { wag: 0.12, wagF: 4, live: 0.7, earBack: 0 }, serious: { wag: 0.06, wagF: 3, live: 0.6, earBack: -0.15 },
  sad: { wag: 0.0, wagF: 2, live: 0.45, earBack: -0.35 }, fear: { wag: 0.0, wagF: 2, live: 0.5, earBack: -0.4 },
  alert: { wag: 0.15, wagF: 7, live: 0.9, earBack: 0 }, smug: { wag: 0.2, wagF: 6, live: 0.8, earBack: 0 },
};
type PFOpt = { emo?: keyof typeof PF_EMO | string; gaze?: number; talk?: boolean; antic?: number[]; keep?: (keyof DogOpts)[]; amount?: number };
/** the performance layer for time t. Fields the shot sets explicitly win where they are "acting" (eyeExpr, expr, mouth, pose...);
 *  for the living details we ADD to the shot's values (look, brow, tilt, sq, flap, tail) and take the max (blink, fold). */
const PF_apply = (o: DogOpts, t: number, p: PFOpt = {}): DogOpts => {
  const k = p.amount ?? 1, E = PF_EMO[p.emo ?? "happy"] ?? PF_EMO.happy, keep = new Set(p.keep ?? []);
  const r: DogOpts = { ...o };
  // breathing: slow chest rise (0.3 Hz), replaces the old 0.5 Hz bob
  if (!keep.has("sq")) r.sq = (o.sq ?? 0) * 0.5 + 0.011 * Math.sin(t * 2 * Math.PI * 0.3) * E.live * k;
  // eyes: natural blinks + saccades (only for open-eye expressions)
  const shut = ["sleep", "chew", "scream", "dizzy"].includes((o.eyeExpr ?? o.expr ?? "happy") as string);
  if (!shut && !keep.has("blink")) r.blink = Math.max(o.blink ?? 0, PF_blink(t) * 0.98);
  if (!shut && !keep.has("look")) { const [gx, gy] = PF_gaze(t, (p.gaze ?? 0.35) * (p.talk === false ? 1.6 : 1)); r.look = (o.look ?? 0) + gx * k; r.lookY = (o.lookY ?? 0) + gy * k; }
  // accents on stressed words: brow pop (fast up, slow down) + spring nod (head dips, overshoots, settles)
  let acc = 0, nod = 0, nodV = 0;
  for (const ts of PF_STRESS) { const d = t - ts + 0.06; if (d < 0 || d > 1.2) continue;
    acc = Math.max(acc, d < 0.1 ? d / 0.1 : Math.exp(-(d - 0.1) * 3.2)); nod += PF_kick(d, 2.6, 0.35); nodV += PF_kick(d - 0.1, 2.6, 0.35); }
  if (!keep.has("brow")) r.brow = (o.brow ?? 0) + 0.32 * acc * k;
  if (!keep.has("tilt")) r.tilt = (o.tilt ?? 0) * 0.85 + (3.2 * nod + 1.2 * Math.sin(t * 0.9)) * E.live * k;
  // follow-through: ear perks and bandana swings AFTER the head (80-120 ms later = nodV)
  if (!keep.has("fold")) r.fold = Math.max(o.fold ?? 0, clamp(Math.abs(nodV) * 0.9) * k);
  if (!keep.has("flap")) r.flap = (o.flap ?? 0) * 0.5 + (0.35 * nodV + 0.18 * Math.sin(t * 2.1)) * k;
  if (!keep.has("ear")) r.ear = (o.ear ?? 0) + E.earBack;
  // tail by emotion (springy, two frequencies so it never looks like a metronome)
  if (!keep.has("tail")) r.tail = (o.tail ?? 0) * 0.4 + E.wag * (0.8 * Math.sin(t * E.wagF) + 0.2 * Math.sin(t * E.wagF * 1.7 + 1)) * k;
  // anticipation before a big reaction at time ta: duck (squash) 0.12 s, then stretch with overshoot
  for (const ta of p.antic ?? []) { const d = t - ta;
    if (d > -0.14 && d < 0) r.sq = (r.sq ?? 0) + 0.06 * Math.sin(((d + 0.14) / 0.14) * Math.PI / 2);
    else if (d >= 0 && d < 0.8) r.sq = (r.sq ?? 0) - 0.07 * PF_kick(d, 3.4, 0.3) * 1.6; }
  return r;
};
