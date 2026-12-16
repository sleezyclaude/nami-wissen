// Nami Studio · Cinematic World 2.0 · transitions.ts  (concatenable 2D; needs G, CUR_S, clamp, lerp)
// Spatial transitions between two shots. Each shot is a draw callback (g) => void in design space 1080x1920.
// Rule: a transition must carry meaning (same shape, same motion direction, cause -> effect). Max 0.5 s.
//   TR_matchCut(g, u, A, B, pa, pb, ra, rb)  A zooms into shape at pa (radius ra) while B grows out of the same
//                                           shape at pb (radius rb): ring -> ear, button -> pupil, plate -> bowl
//   TR_zoomThrough(g, u, A, B, p)            fly into a point of A (radial blur), B pulls back from the centre
//   TR_iris(g, u, A, B, p, r0)               B opens as a circle from p (soft edge)
//   TR_whip(g, u, A, B, dir)                 whip pan with motion blur, direction = story direction
//   TR_flash(g, u, col)                      overlay: short light flash at u = 0.5 (use with any of the above)
type DrawFn = (g: G) => void;
const TRB: Record<string, HTMLCanvasElement> = {};
const trBuf = (k: string) => {
  const w = Math.round(1080 * CUR_S), h = Math.round(1920 * CUR_S);
  let c = TRB[k]; if (!c || c.width !== w) { c = document.createElement("canvas"); c.width = w; c.height = h; TRB[k] = c; }
  const g = c.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(CUR_S, 0, 0, CUR_S, 0, 0); return { c, g };
};
const trShot = (k: string, f: DrawFn) => { const b = trBuf(k); b.g.save(); f(b.g); b.g.restore(); return b.c; };
const trEase = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
/** draw a rendered shot canvas scaled by s around design point p (p stays where it is, moved to q) */
const trPlace = (g: G, c: HTMLCanvasElement, p: [number, number], s: number, q: [number, number] = p, a = 1, blur = 0) => {
  g.save(); g.globalAlpha *= a; if (blur > 0.3) g.filter = `blur(${(blur * CUR_S).toFixed(1)}px)`;
  g.translate(q[0], q[1]); g.scale(s, s); g.translate(-p[0], -p[1]); g.drawImage(c, 0, 0, 1080, 1920); g.restore();
};
const TR_matchCut = (g: G, u: number, A: DrawFn, B: DrawFn, pa: [number, number], pb: [number, number], ra: number, rb: number) => {
  const e = trEase(u), cA = trShot("A", A), cB = trShot("B", B), mid: [number, number] = [lerp(pa[0], pb[0], e), lerp(pa[1], pb[1], e)];
  const r = lerp(ra, rb, e);          // the shared shape radius on screen
  const sA = r / ra, sB = r / rb;     // A grows until its shape has radius r, B starts big-shape-matched and settles to 1
  if (e < 1) trPlace(g, cA, pa, sA, mid, 1, 6 * Math.sin(Math.PI * e));
  if (e > 0) trPlace(g, cB, pb, sB, mid, clamp((e - 0.35) / 0.3), 6 * Math.sin(Math.PI * e));
};
const TR_zoomThrough = (g: G, u: number, A: DrawFn, B: DrawFn, p: [number, number]) => {
  const e = trEase(u);
  if (e < 0.5) { const k = e / 0.5, cA = trShot("A", A); for (let i = 0; i < 4; i++) trPlace(g, cA, p, 1 + k * k * (3 + i * 0.6), p, i === 0 ? 1 : 0.25, k * 8); }   // scale about p: frame stays covered
  else { const k = (e - 0.5) / 0.5, cB = trShot("B", B); for (let i = 0; i < 3; i++) trPlace(g, cB, [540, 960], 1 + (1 - k) * (1 - k) * (1.6 + i * 0.4), [540, 960], i === 0 ? 1 : 0.22 * (1 - k), (1 - k) * 8); }
  TR_flash(g, u, "255,246,226", 0.55);
};
const TR_iris = (g: G, u: number, A: DrawFn, B: DrawFn, p: [number, number], r0 = 0) => {
  const e = trEase(u), cA = trShot("A", A), cB = trShot("B", B), R = lerp(r0, 2300, e);
  g.drawImage(cA, 0, 0, 1080, 1920);
  const m = trBuf("M"); m.g.drawImage(cB, 0, 0, 1080, 1920); m.g.globalCompositeOperation = "destination-in";
  const gr = m.g.createRadialGradient(p[0], p[1], Math.max(0, R - 40), p[0], p[1], R + 1); gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
  m.g.fillStyle = gr; m.g.fillRect(0, 0, 1080, 1920); m.g.globalCompositeOperation = "source-over"; g.drawImage(m.c, 0, 0, 1080, 1920);
};
const TR_whip = (g: G, u: number, A: DrawFn, B: DrawFn, dir: 1 | -1 = 1) => {
  // real pan: A slides out, B slides in right behind it (one continuous strip, never an empty edge), smeared along the motion
  const e = trEase(u), cA = trShot("A", A), cB = trShot("B", B), off = -dir * 1080 * e, n = 7, sp = 1080 * 0.09 * Math.sin(Math.PI * e);
  for (let i = 0; i < n; i++) {
    const d = off - dir * sp * (i / (n - 1) - 0.5) * 2; g.save(); g.globalAlpha *= i === 0 ? 1 : 1 / (i + 1);
    g.drawImage(cA, d, 0, 1080, 1920); g.drawImage(cB, d + dir * 1080, 0, 1080, 1920); g.restore();
  }
};
const TR_flash = (g: G, u: number, col = "255,255,255", amt = 0.7) => { const a = amt * Math.exp(-Math.pow((u - 0.5) / 0.12, 2)); if (a < 0.01) return; g.save(); g.fillStyle = `rgba(${col},${a.toFixed(3)})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
