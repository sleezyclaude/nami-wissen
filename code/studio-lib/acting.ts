// ======================================================================================================
// STUDIO ACTING 2.0 (13.12.2026): Namis Emotions- und Schauspielsystem. Concatenable snippet (no imports).
// Needs: clamp, lerp, DogOpts, DogExpr (scene head) and perform.ts (PF_apply, PF_kick).
// Design bleibt gesperrt: nur DogOpts-Regler (inkl. der neuen tailDrop/headY, beide 0 = Original).
//
// Benutzung in einer Einstellung:
//   const TRACK: ActTrack = [[0, "curious"], [2.1, "surprise"], [2.6, "joy", 0.8]];  // Zeit, Emotion, Intensität
//   const a = ACT_at(t, TRACK, mouthAt(t));            // -> { o, dx, dy, rot, emo }
//   drawN(g, { o: { pose: "sit", ...a.o }, at: { ...at, x: at.x + a.dx * at.size / 1000, y: at.y + a.dy * at.size / 1000, rot: a.rot } })
// Jede Emotion = Augen + Brauen + Ohren + Kopf + Körper + Schwanz + Timing + eigene Bewegungsfigur ("beat").
// Übergänge: Zahlen werden mit emotionsabhängiger Dauer überblendet (Schreck 0,12 s, Trauer 0,7 s),
// Augen-/Mund-Form wechselt bei 35 % im Schutz eines Lidschlags, starke Emotionen bekommen Ausholen.
// ======================================================================================================
type Emo = "neutral" | "joy" | "surprise" | "fear" | "unsure" | "skeptic" | "curious" | "confused" | "sad" | "frustrated" | "proud" | "relief" | "playful";
type ActTrack = [number, Emo, number?][];
type ActPose = {
  eye: DogExpr; mouth: DogExpr;           // eye shape (eyeExpr) and resting mouth (when she is not talking)
  brow: number | null; browTilt: number;  // null = let the eye expression's own brows act (e.g. "huh": one brow up)
  ear: number; fold: number;              // ears back (-0.4) .. neutral (0); fold 1 = folded ear perks up
  tilt: number; look: number; lookY: number; headY: number; // head
  sq: number; lean: number; tailDrop: number;               // body: crouch(+)/stretch(-), lean deg (+ forward/right), tail low(+)/high(-)
  wag: number; wagF: number;                                // tail
  lid: number; wet: number; tongue: number; paw: number;    // details
  gaze: number; blinkK: number; tremble: number;            // timing: saccade range, blink rate factor, trembling
  inT: number; antic: number;                               // transition time in, anticipation strength (0 = none)
};
const N0: ActPose = { eye: "talk", mouth: "content", brow: 0.1, browTilt: 0, ear: 0, fold: 0, tilt: 0, look: 0, lookY: 0, headY: 0, sq: 0, lean: 0, tailDrop: 0,
  wag: 0.18, wagF: 6, lid: 0, wet: 0, tongue: 0, paw: 0, gaze: 0.3, blinkK: 1, tremble: 0, inT: 0.35, antic: 0 };
const ACT: Record<Emo, ActPose> = {
  neutral: N0,
  // Freude: Augen lachen (geschlossene Bögen), Ohr springt hoch, Kopf leicht schief, Brust raus, Schwanz hoch + schnell
  joy: { ...N0, eye: "joy", mouth: "joy", brow: 0.35, fold: 1, tilt: 7, headY: -0.3, sq: -0.04, tailDrop: -0.7, wag: 0.5, wagF: 13, gaze: 0.15, inT: 0.22, antic: 0.7 },
  // Überraschung: Augen weit (Weiß), Brauen ganz hoch, Kopf zuckt zurück, Körper streckt sich, Schwanz erstarrt
  surprise: { ...N0, eye: "shock", mouth: "wow", brow: 1, browTilt: 0.15, fold: 1, headY: -0.6, sq: -0.08, lean: -3, wag: 0, wagF: 2, gaze: 0, blinkK: 0.2, inT: 0.12, antic: 1 },
  // Angst: große Augen, besorgte Brauen, Ohren flach, Kopf zwischen die Schultern, geduckt, Schwanz eingeklemmt, Zittern
  fear: { ...N0, eye: "innocent", mouth: "guilty", brow: 0.45, browTilt: 1, ear: -0.4, lookY: 0.25, headY: 0.75, sq: 0.07, lean: -2.5, tailDrop: 1, wag: 0, gaze: 0.55, blinkK: 1.6, tremble: 1, inT: 0.18, antic: 0.4 },
  // Unsicherheit: besorgte Brauen, Blick weicht nach unten aus, Gewicht wandert, Pfote zögert, Schwanz tief + langsam
  unsure: { ...N0, eye: "talk", mouth: "content", brow: 0.25, browTilt: 0.8, ear: -0.18, tilt: -6, look: -0.4, lookY: 0.45, headY: 0.3, sq: 0.03, tailDrop: 0.45, wag: 0.08, wagF: 3, paw: 0.22, gaze: 0.45, inT: 0.45 },
  // Skepsis: eine Braue hoch ("huh"), halb gesenkte Lider, Seitenblick, Kopf leicht zurück, Schwanz still
  skeptic: { ...N0, eye: "huh", mouth: "content", brow: null, browTilt: 0, tilt: -8, look: 0.55, headY: -0.25, lean: -1.5, lid: 0.28, wag: 0.02, wagF: 2, gaze: 0.12, blinkK: 0.6, inT: 0.4 },
  // Neugier: große Augen, Ohr gespitzt, DER Kopf-schief-Moment (wechselt die Seite), nach vorn gelehnt
  curious: { ...N0, eye: "innocent", mouth: "content", brow: 0.55, browTilt: 0.2, fold: 1, tilt: 15, headY: -0.15, lean: 3, sq: -0.02, wag: 0.2, wagF: 5, gaze: 0.2, inT: 0.3, antic: 0.3 },
  // Verwirrung: ungleiche Augen ("huh"), Blick nach oben, Kopf kippt hin und her mit Pausen
  confused: { ...N0, eye: "huh", mouth: "huh", brow: null, browTilt: 0.4, tilt: 12, lookY: -0.35, look: 0.2, headY: 0, wag: 0.05, wagF: 2, gaze: 0.35, inT: 0.35 },
  // Traurigkeit: Lider schwer, Brauen innen hoch, Augen feucht, Ohren flach, Kopf sinkt, Schwanz tief + still, langsames Blinzeln
  sad: { ...N0, eye: "guilty", mouth: "guilty", brow: 0.3, browTilt: 1, ear: -0.4, lookY: 0.6, headY: 0.85, sq: 0.05, tailDrop: 0.85, wag: 0, wet: 0.35, gaze: 0.12, blinkK: 0.45, inT: 0.7 },
  // Frust: Brauen tief + innen runter, schmale Augen, Schnauben (Ruck in Kopf und Körper), Schwanz zuckt kurz
  frustrated: { ...N0, eye: "talk", mouth: "guilty", brow: -0.8, browTilt: -1, ear: -0.2, lid: 0.25, tilt: -3, headY: 0.2, sq: 0.03, wag: 0.07, wagF: 9, gaze: 0.15, inT: 0.25, antic: 0.3 },
  // Stolz: Kinn hoch, Lider halb (selbstzufrieden), Brust raus, Schwanz hoch, gemächliches Wedeln
  proud: { ...N0, eye: "smug", mouth: "smug", brow: 0.45, browTilt: -0.3, headY: -0.85, lookY: -0.15, sq: -0.06, tailDrop: -0.85, wag: 0.25, wagF: 5, gaze: 0.08, blinkK: 0.7, inT: 0.4 },
  // Erleichterung: großes Ausatmen (sinkt zusammen, richtet sich wieder auf), Augen kurz zu, Ohren lösen sich
  relief: { ...N0, eye: "content", mouth: "content", brow: 0.15, browTilt: 0.5, ear: 0, headY: 0.25, sq: 0.03, tailDrop: 0.1, wag: 0.18, wagF: 4, gaze: 0.2, inT: 0.55 },
  // Verspieltheit: Zunge, Kopf pendelt, kleine Hüpfer, Pfote tippt, Schwanz wild
  playful: { ...N0, eye: "talk", mouth: "blep", brow: 0.45, fold: 1, tilt: 10, headY: -0.2, sq: -0.02, tailDrop: -0.6, wag: 0.55, wagF: 14, tongue: 0.5, gaze: 0.3, inT: 0.25, antic: 0.5 },
};
const ACT_E = (u: number) => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const ACT_NUM: (keyof ActPose)[] = ["browTilt", "ear", "fold", "tilt", "look", "lookY", "headY", "sq", "lean", "tailDrop", "wag", "wagF", "lid", "wet", "tongue", "paw", "gaze", "blinkK", "tremble"];
/** scale a pose's deviation from neutral by intensity k (0..1.3) */
const ACT_scale = (p: ActPose, k: number): ActPose => { const r: any = { ...p }; for (const f of ACT_NUM) r[f] = lerp(N0[f] as number, p[f] as number, k); if (p.brow !== null) r.brow = lerp(N0.brow as number, p.brow, k); return r; };

/** emotion-specific motion figure ("beat") at time since the emotion started (ts) and absolute t: additive offsets */
const ACT_beat = (e: Emo, ts: number, t: number, k: number) => {
  const r = { tilt: 0, sq: 0, headY: 0, look: 0, lookY: 0, dx: 0, dy: 0, rot: 0, paw: 0, blink: 0 };
  switch (e) {
    case "joy": r.sq = -0.03 * Math.abs(Math.sin(t * 2 * Math.PI * 1.9)) * k; r.dy = -10 * Math.abs(Math.sin(t * 2 * Math.PI * 1.9)) * k; r.tilt = 3 * Math.sin(t * 3.1) * k; break;
    case "surprise": r.headY = -0.5 * PF_kick(ts, 3.0, 0.3); r.look = ts < 0.25 ? 0.5 * Math.sin(ts / 0.25 * Math.PI) : 0; break; // double-take, then freeze
    case "fear": { const ph = Math.floor(t / 0.62); r.look = (ph % 3 === 0 ? -0.6 : ph % 3 === 1 ? 0.5 : 0) * k; // darting eyes
      r.dx = 2.6 * Math.sin(t * 2 * Math.PI * 4.6) * k; r.rot = 0.5 * Math.sin(t * 2 * Math.PI * 4.6 + 1) * k; break; } // tremble <= 5 Hz (rule)
    case "unsure": r.rot = 1.8 * Math.sin(t * 1.7) * k; r.paw = 0.12 * Math.max(0, Math.sin(t * 1.3)) * k; r.look = 0.15 * Math.sin(t * 0.9) * k; break; // weight shift, hesitating paw
    case "skeptic": r.tilt = -2 * Math.sin(t * 0.8) * k; r.lookY = 0.08 * Math.sin(t * 0.6); break;
    case "curious": { const side = Math.floor(ts / 1.7) % 2 ? -1 : 1, d = ts % 1.7; r.tilt = (side < 0 ? -26 : 0) * k + 4 * PF_kick(d, 2.2, 0.35) * k * side; break; } // tilt flips side every 1.7 s, springs in
    case "confused": { const ph = Math.floor(ts / 1.1) % 2 ? -1 : 1, d = ts % 1.1; r.tilt = (ph < 0 ? -22 : 0) * k + 5 * PF_kick(d, 2.6, 0.3) * ph * k; break; }
    case "sad": r.sq = 0.02 * Math.sin(t * 2 * Math.PI * 0.22) * k; r.headY = 0.08 * Math.sin(t * 2 * Math.PI * 0.22) * k; break; // slow heavy breathing
    case "frustrated": { const d = ts % 1.5; r.sq = 0.06 * PF_kick(d, 3.5, 0.4) * k; r.headY = 0.35 * PF_kick(d, 3.5, 0.4) * k; break; } // huff
    case "proud": r.tilt = 2 * Math.sin(t * 0.7) * k; break;
    case "relief": { r.sq = (ts < 0.45 ? 0.07 * Math.sin(ts / 0.45 * Math.PI / 2) : 0.07 * Math.exp(-(ts - 0.45) * 2.4)) * k; r.headY = r.sq * 6; r.blink = ts < 0.7 ? 1 : 0; break; } // long exhale, eyes closed
    case "playful": r.dy = -16 * Math.max(0, Math.sin(t * 2 * Math.PI * 1.6)) * k; r.sq = 0.03 * Math.sin(t * 2 * Math.PI * 1.6 + 2) * k; r.tilt = 6 * Math.sin(t * 2.4) * k; r.paw = 0.35 * Math.max(0, Math.sin(t * 2 * Math.PI * 0.8)) * k; break;
  }
  return r;
};

/** state of a track at time t: previous pose A, current pose B, blend u, time since B started */
const ACT_state = (t: number, tr: ActTrack) => {
  let i = 0; for (let j = 0; j < tr.length; j++) if (t >= tr[j][0]) i = j;
  const cur = tr[i], prev = tr[Math.max(0, i - 1)];
  const B = ACT_scale(ACT[cur[1]], cur[2] ?? 1), A = i > 0 ? ACT_scale(ACT[prev[1]], prev[2] ?? 1) : B;
  const ts = t - cur[0];
  return { A, B, u: i > 0 ? ACT_E(ts / B.inT) : 1, ts, emo: cur[1], k: cur[2] ?? 1, prevEmo: prev[1], tA: i > 0 ? ts + (cur[0] - prev[0]) : ts };
};

/** full acting result for time t. m = lip-sync mouth opening (0 = silent). Feed o into drawN (PF_apply adds micro-life). */
const ACT_at = (t: number, tr: ActTrack, m = 0) => {
  const S = ACT_state(t, tr), { A, B, u } = S;
  const L = (f: keyof ActPose) => lerp(A[f] as number, B[f] as number, u);
  const sw = u >= 0.35, P = sw ? B : A;
  // anticipation: the body ducks against the coming move just BEFORE the new emotion reads (first 0.12 s of the switch)
  const an = B.antic > 0 && S.ts < 0.12 ? Math.sin(S.ts / 0.12 * Math.PI) * 0.05 * B.antic : 0;
  // beats: outgoing beat fades out while the new one fades in
  const bA = ACT_beat(S.prevEmo, S.tA, t, (S.prevEmo === S.emo ? 0 : 1 - u) * (tr.length ? 1 : 0)), bB = ACT_beat(S.emo, S.ts, t, u * S.k);
  const b = (f: keyof ReturnType<typeof ACT_beat>) => (bA[f] as number) * (S.prevEmo === S.emo ? 0 : 1) + (bB[f] as number);
  const brow = sw ? (B.brow === null ? undefined : (A.brow === null ? B.brow : lerp(A.brow, B.brow, u))) : (A.brow === null ? undefined : (B.brow === null ? A.brow : lerp(A.brow, B.brow, u)));
  const switchBlink = Math.max(0, 1 - Math.abs(u - 0.35) / 0.18) * (S.ts < B.inT * 1.2 && S.ts > 0 && A.eye !== B.eye ? 1 : 0);
  const talking = m > 0.06;
  const o: Partial<DogOpts> = {
    expr: talking ? "talk" : P.mouth, mouth: talking ? m : 0.6, eyeExpr: P.eye,
    brow, browTilt: L("browTilt"), ear: L("ear"), fold: clamp(L("fold") * (0.85 + 0.15 * Math.sin(t * 5))),
    tilt: L("tilt") + b("tilt"), look: L("look") + b("look"), lookY: L("lookY") + b("lookY"),
    headY: clamp(L("headY") + b("headY"), -1, 1), sq: L("sq") + b("sq") + an, tailDrop: L("tailDrop"),
    tail: L("wag") * (0.8 * Math.sin(t * L("wagF")) + 0.2 * Math.sin(t * L("wagF") * 1.7 + 1)),
    blink: Math.max(L("lid"), switchBlink, b("blink")), wet: L("wet"), tongueOut: L("tongue"), tongueSway: Math.sin(t * 6), paw: clamp(L("paw") + b("paw")),
  };
  return { o, dx: b("dx"), dy: b("dy"), rot: L("lean") + b("rot"), emo: S.emo, gaze: L("gaze"), blinkK: L("blinkK") };
};
/** PF_apply options that match the acting state (so the life layer never fights the emotion) */
const ACT_pf = (a: ReturnType<typeof ACT_at>): PFOpt => ({ gaze: a.gaze, keep: ["tail", "ear", "fold", "sq"], amount: 1, emo: a.emo === "sad" || a.emo === "fear" ? a.emo : "calm" });
