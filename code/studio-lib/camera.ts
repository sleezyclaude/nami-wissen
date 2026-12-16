// Nami Studio · Cinematic World 2.0 · camera.ts  (concatenable; needs type Cam/V3 from world3d or w3d, clamp, lerp)
// Camera with intent ("Kamera mit Haltung"): every move has a reason. NO constant orbiting/arcs (Maurice 12.12.).
// Library:
//   CAM_mix(a, b, u)                 straight blend (pos, look, fov, roll)
//   CAM_path(keys, u)                fly-through: Catmull-Rom spline through Cam keys (pos + look), fov/roll lerp
//   CAM_push(c, u, k)                push in toward the look point (k = share of the distance, 0.15 = gentle)
//   CAM_dogEye(x, z, look, h)        Nami's eye height (0.38 m), slightly upward look = world is big
//   CAM_macro(target, dir, dist)     macro/ECU: very close, long lens (fov 22), pair with W bg blur for depth of field
//   CAM_handheld(c, t, amp)          subtle living camera (smooth noise <= 1.2 cm, never jitter)
//   CAM_shake(c, t, t0, amp)         impact shake, decays in 0.35 s (doorbell, bang, drop)
//   CAM_follow(c, target, lag)       keep a moving subject framed (pos + look shift by target)
//   TIME_ramp(t, segs)               slow motion / speed ramps: segs [[t0, t1, speed]] -> story time
type CamT = { pos: [number, number, number]; look: [number, number, number]; fov: number; roll?: number };
const CAM_ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const CAM_easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const v3l = (a: number[], b: number[], u: number): [number, number, number] => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const CAM_mix = (a: CamT, b: CamT, u: number): CamT => ({ pos: v3l(a.pos, b.pos, u), look: v3l(a.look, b.look, u), fov: lerp(a.fov, b.fov, u), roll: lerp(a.roll ?? 0, b.roll ?? 0, u) });
const cr = (p0: number, p1: number, p2: number, p3: number, u: number) => 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
const crV = (P: number[][], u: number): [number, number, number] => {
  const n = P.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
  const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)];
  return [cr(a[0], b[0], c[0], d[0], f), cr(a[1], b[1], c[1], d[1], f), cr(a[2], b[2], c[2], d[2], f)];
};
const CAM_path = (keys: CamT[], u: number): CamT => {
  const n = keys.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
  return { pos: crV(keys.map((k) => k.pos), u), look: crV(keys.map((k) => k.look), u), fov: lerp(keys[i].fov, keys[i + 1].fov, f), roll: lerp(keys[i].roll ?? 0, keys[i + 1].roll ?? 0, f) };
};
const CAM_push = (c: CamT, u: number, k = 0.15): CamT => ({ ...c, pos: v3l(c.pos, c.look, k * u) });
const CAM_dogEye = (x: number, z: number, look: [number, number, number], h = 0.38, fov = 52): CamT => ({ pos: [x, h, z], look, fov });
const CAM_macro = (target: [number, number, number], dir: [number, number, number], dist = 0.22, fov = 22): CamT => {
  const n = Math.hypot(dir[0], dir[1], dir[2]) || 1; return { pos: [target[0] + (dir[0] / n) * dist, target[1] + (dir[1] / n) * dist, target[2] + (dir[2] / n) * dist], look: target, fov };
};
const nz = (t: number, s: number) => Math.sin(t * 1.3 + s) * 0.5 + Math.sin(t * 2.1 + s * 1.7) * 0.3 + Math.sin(t * 3.7 + s * 2.3) * 0.2;
const CAM_handheld = (c: CamT, t: number, amp = 0.008): CamT => ({ ...c, pos: [c.pos[0] + amp * nz(t, 1), c.pos[1] + amp * nz(t, 4), c.pos[2] + amp * 0.5 * nz(t, 7)], look: [c.look[0] + amp * 0.6 * nz(t, 2), c.look[1] + amp * 0.6 * nz(t, 5), c.look[2]], roll: (c.roll ?? 0) + amp * 0.6 * nz(t, 9) });
const CAM_shake = (c: CamT, t: number, t0: number, amp = 0.02): CamT => {
  const tt = t - t0; if (tt < 0 || tt > 0.5) return c; const k = amp * Math.exp(-tt * 9) * Math.sin(tt * 70);
  return { ...c, pos: [c.pos[0] + k, c.pos[1] + k * 0.6, c.pos[2]], roll: (c.roll ?? 0) + k * 0.8 };
};
const CAM_follow = (c: CamT, d: [number, number, number]): CamT => ({ ...c, pos: [c.pos[0] + d[0], c.pos[1] + d[1], c.pos[2] + d[2]], look: [c.look[0] + d[0], c.look[1] + d[1], c.look[2] + d[2]] });
/** speed ramp: segments [t0, t1, speed]; outside segments speed 1; returns story time (smooth in/out over 0.12 s) */
const TIME_ramp = (t: number, segs: [number, number, number][]) => {
  let story = 0, prev = 0; const pts = [...new Set([0, ...segs.flatMap((s) => [s[0], s[1]]), t])].filter((x) => x <= t).sort((a, b) => a - b);
  const sp = (x: number) => { let v = 1; for (const [a, b, s] of segs) { const e = 0.12, w = clamp((x - a) / e) * clamp((b - x) / e); v = lerp(v, s, w); } return v; };
  for (const p of pts) { const n = Math.max(1, Math.ceil((p - prev) / 0.02)), h = (p - prev) / n; for (let i = 0; i < n; i++) story += sp(prev + (i + 0.5) * h) * h; prev = p; }
  return story;
};
/** Kamerareise (13.12.): EINE durchgehende Fahrt ueber mehrere Orte. keys = [Zeit, Kamera oder Kamera(t)] (dynamische Keys folgen
 *  z. B. einer laufenden Figur). Catmull-Rom durch alle Keys, Zeit stueckweise auf die Keys abgebildet, sanft an Start/Ende.
 *  Beispiel: CAM_journey([[0, tuer], [3, (t) => folge(t)], [8, kranHoch], [11, ballNah]], t) */
type CamKey = [number, CamT | ((t: number) => CamT)];
const CAM_journey = (keys: CamKey[], t: number, smooth = true): CamT => {
  const K = keys.map(([tk, c]) => (typeof c === "function" ? c(t) : c)), T = keys.map((k) => k[0]), n = K.length - 1;
  if (t <= T[0]) return K[0]; if (t >= T[n]) return K[n];
  let i = 0; while (i < n - 1 && t > T[i + 1]) i++;
  // time -> key index with a monotone cubic (Fritsch-Carlson): speed is CONTINUOUS through every key (no stop, no jolt),
  // eases only at the very start and end of the journey. 13.12. v2 (v1 slowed down at every key = felt like a chain of zooms).
  const d = T.slice(1).map((tk, k) => 1 / (tk - T[k]));                 // slope (index per second) of each segment
  const m = T.map((_, k) => k === 0 || k === n ? (smooth ? 0 : d[Math.min(k, n - 1)]) : (d[k - 1] * d[k] <= 0 ? 0 : (2 * d[k - 1] * d[k]) / (d[k - 1] + d[k])));
  const h = T[i + 1] - T[i], x = (t - T[i]) / h, x2 = x * x, x3 = x2 * x;
  const sIdx = i * (2 * x3 - 3 * x2 + 1) + (i + 1) * (-2 * x3 + 3 * x2) + h * m[i] * (x3 - 2 * x2 + x) + h * m[i + 1] * (x3 - x2);
  const u = Math.max(0, Math.min(1, sIdx / n)), f = Math.max(0, Math.min(1, sIdx - i));
  return { pos: crV(K.map((k) => k.pos), u), look: crV(K.map((k) => k.look), u), fov: lerp(K[i].fov, K[i + 1].fov, f), roll: 0 };
};
