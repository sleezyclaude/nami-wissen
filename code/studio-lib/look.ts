// ======================================================================================================
// STUDIO LOOK v1 (13.12.2026): cinematic light for the Nami canvas pipeline.
// Concatenable snippet (no imports): needs G, CUR_S, clamp, lerp from the scene head.
// Principle: the SET gets graded (cool, contrasty, depth); NAMI is never graded, she only gets a rim light,
// so her orange stays exactly the locked palette (Identity Lock) and pops against teal / blue backgrounds.
// Usage:
//   LK_use("blueHour")                         once per shot (or per frame) -> current preset
//   LK_set(cv)  -> graded copy of a 3D/2D set canvas (bg3 draws this instead of cv)
//   LK_char(g, bbox, g2 => nami(g2, o, at), at) draws a character with rim light (returns what draw returns)
//   LK_finish(g, t)                            after the shot: light glow, haze, dust, vignette (screen space)
// ======================================================================================================
type LKPreset = {
  name: string;
  set: { bright: number; sat: number; contrast: number; tint: string; tintA: number; hue?: string; hueA?: number }; // grade of the set only
  rim: { col: string; a: number; dir: [number, number]; w: number } | null;          // dir = towards the light (screen space)
  bounce: { col: string; a: number } | null;                                         // soft cool fill on the shadow side
  glow: { x: number; y: number; r: number; col: string; a: number }[];               // visible light sources (screen space, 1080x1920)
  vig: { col: string; a: number }; dust: { n: number; col: string; a: number } | null; haze: { col: string; a: number } | null;
};
const LK_PRESETS: Record<string, LKPreset> = {
  // daylight, cool: teal / sky walls, sun from the upper left, warm Nami pops (default for problem-solution scenes)
  coolDay: { name: "coolDay", set: { bright: 0.92, sat: 1.12, contrast: 1.08, tint: "#9ed8e6", tintA: 0.55, hue: "#2aa7b8", hueA: 0.38 },
    rim: { col: "#fff3d6", a: 0.8, dir: [-0.75, -0.66], w: 0.02 }, bounce: { col: "#7fd4ff", a: 0.22 },
    glow: [{ x: 60, y: 300, r: 900, col: "rgba(255,244,214,0.55)", a: 1 }], vig: { col: "12,40,60", a: 0.42 },
    dust: { n: 26, col: "255,250,230", a: 0.55 }, haze: null },
  // blue hour / evening inside: abendblau set, warm practical lamp, cyan rim from the window
  blueHour: { name: "blueHour", set: { bright: 1.0, sat: 1.12, contrast: 1.08, tint: "#a9bdf0", tintA: 0.42, hue: "#3a64c8", hueA: 0.26 },
    rim: { col: "#a9ecff", a: 0.8, dir: [0.7, -0.7], w: 0.022 }, bounce: { col: "#ffb36b", a: 0.18 },
    glow: [{ x: 880, y: 520, r: 700, col: "rgba(120,190,255,0.40)", a: 1 }, { x: 160, y: 1180, r: 520, col: "rgba(255,170,90,0.45)", a: 1 }],
    vig: { col: "8,14,48", a: 0.55 }, dust: { n: 20, col: "200,230,255", a: 0.45 }, haze: { col: "60,90,170", a: 0.10 } },
  // night: deep blue set, warm lamp cone, strong cool rim (sleep / fear topics, F11 look)
  night: { name: "night", set: { bright: 0.72, sat: 1.1, contrast: 1.15, tint: "#6f84d0", tintA: 0.75, hue: "#2f4fb0", hueA: 0.5 },
    rim: { col: "#9fdcff", a: 0.85, dir: [0.6, -0.8], w: 0.022 }, bounce: { col: "#ffb36b", a: 0.22 },
    glow: [{ x: 540, y: 820, r: 820, col: "rgba(255,190,110,0.30)", a: 1 }], vig: { col: "6,8,30", a: 0.65 },
    dust: { n: 16, col: "190,215,255", a: 0.35 }, haze: { col: "40,60,140", a: 0.12 } },
  // warm emotional moment (reunion, comfort): golden set, soft pink rim; use sparingly
  warm: { name: "warm", set: { bright: 0.95, sat: 1.05, contrast: 1.05, tint: "#ffd2a6", tintA: 0.35 },
    rim: { col: "#ffe7c2", a: 0.85, dir: [-0.6, -0.8], w: 0.012 }, bounce: { col: "#ff9fb8", a: 0.14 },
    glow: [{ x: 100, y: 260, r: 1000, col: "rgba(255,214,150,0.5)", a: 1 }], vig: { col: "60,30,20", a: 0.35 },
    dust: { n: 22, col: "255,235,200", a: 0.5 }, haze: null },
  // alarm / tension (doorbell, danger): cool dark set, red pulse glow, hard white rim
  alarm: { name: "alarm", set: { bright: 0.78, sat: 1.1, contrast: 1.2, tint: "#7d8fc4", tintA: 0.7, hue: "#34407a", hueA: 0.45 },
    rim: { col: "#ffffff", a: 1.0, dir: [0.75, -0.66], w: 0.013 }, bounce: { col: "#ff4b5c", a: 0.3 },
    glow: [{ x: 900, y: 600, r: 760, col: "rgba(255,70,90,0.40)", a: 1 }], vig: { col: "20,8,30", a: 0.6 }, dust: null, haze: null },
  // inner view / science (x-ray, brain, ear, nose inside): deep teal, glowing cyan edges
  science: { name: "science", set: { bright: 0.8, sat: 1.2, contrast: 1.15, tint: "#3fb7c4", tintA: 0.7, hue: "#159aa8", hueA: 0.55 },
    rim: { col: "#8ffcff", a: 1.0, dir: [0, -1], w: 0.014 }, bounce: { col: "#b48cff", a: 0.2 },
    glow: [{ x: 540, y: 900, r: 900, col: "rgba(80,240,255,0.25)", a: 1 }], vig: { col: "0,20,30", a: 0.6 },
    dust: { n: 40, col: "160,255,250", a: 0.5 }, haze: null },
};
// physical: realistic PBR worlds light themselves (sun, sky, lamps) -> no grading, no overlay glows, only a soft vignette.
// rim/bounce are only used as Nami's form-light colours (key from the scene's sun, cool sky bounce).
LK_PRESETS.physical = { name: "physical", set: { bright: 1, sat: 1, contrast: 1, tint: "#ffffff", tintA: 0 },
  rim: { col: "#ffd9a8", a: 0.7, dir: [-0.7, -0.7], w: 0.0 }, bounce: { col: "#9fb2ff", a: 0.16 }, glow: [], vig: { col: "20,14,30", a: 0.32 }, dust: null, haze: null } as LKPreset;
let LK: LKPreset = LK_PRESETS.coolDay;
let LK_PULSE = 0; // 0..1 extra glow intensity (e.g. alarm blink, set per frame)
const LK_use = (name: string) => { LK = LK_PRESETS[name] ?? LK_PRESETS.coolDay; return LK; };
const LK_cv: Record<string, HTMLCanvasElement> = {};
const LK_buf = (k: string, w: number, h: number) => {
  let c = LK_cv[k]; if (!c) { c = LK_cv[k] = document.createElement("canvas"); }
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const x = c.getContext("2d")!; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; x.filter = "none"; x.clearRect(0, 0, w, h); return c;
};

/** graded copy of a set canvas (keeps its alpha, so fg passes stay transparent) */
const LK_set = (src: HTMLCanvasElement, key = "set") => {
  const s = LK.set, c = LK_buf(key, src.width, src.height), x = c.getContext("2d")!;
  x.filter = `brightness(${s.bright}) saturate(${s.sat}) contrast(${s.contrast})`; x.drawImage(src, 0, 0); x.filter = "none";
  if (s.hue && s.hueA) { x.globalCompositeOperation = "color"; x.globalAlpha = s.hueA; x.fillStyle = s.hue; x.fillRect(0, 0, c.width, c.height); } // pulls warm set colours towards the cool key hue, keeps luminance
  x.globalCompositeOperation = "multiply"; x.globalAlpha = s.tintA; x.fillStyle = s.tint; x.fillRect(0, 0, c.width, c.height);
  x.globalAlpha = 1; x.globalCompositeOperation = "destination-in"; x.drawImage(src, 0, 0);
  x.globalCompositeOperation = "source-over";
  return c;
};

/** draw a character into an offscreen box (local-space bbox [x0,y0,x1,y1]) and composite it with rim + bounce light.
 *  size = character size in local px (for rim width); the draw callback gets a context with the SAME local space. */
const LK_char = <R>(g: G, bb: [number, number, number, number], size: number, draw: (g2: G) => R, opt: { rim?: number; dir?: [number, number]; halo?: boolean; key?: { col: string; a: number }; env?: { mul: string; a: number; ao?: number } } = {}): R => {
  const m = g.getTransform();
  const pts = [[bb[0], bb[1]], [bb[2], bb[1]], [bb[0], bb[3]], [bb[2], bb[3]]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  const bx = Math.floor(Math.min(...pts.map((p) => p[0]))) - 4, by = Math.floor(Math.min(...pts.map((p) => p[1]))) - 4;
  const bw = Math.ceil(Math.max(...pts.map((p) => p[0]))) - bx + 8, bh = Math.ceil(Math.max(...pts.map((p) => p[1]))) - by + 8;
  if (bw <= 8 || bh <= 8 || bw > 6000 || bh > 8000) return draw(g);
  const O = LK_buf("chr", bw, bh), o = O.getContext("2d")!;
  o.setTransform(m.a, m.b, m.c, m.d, m.e - bx, m.f - by);
  const r = draw(o);
  const sc = Math.hypot(m.a, m.b), amt = opt.rim ?? 1;
  // solid silhouette mask (stamped 9x to close the hairline seams between the drawn shapes)
  const Mk = LK_buf("msk", bw, bh), mk = Mk.getContext("2d")!;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) mk.drawImage(O, i * 1.5, j * 1.5);
  const tint = (col: string) => { const c = LK_buf("tnt", bw, bh), x = c.getContext("2d")!; x.drawImage(Mk, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = col; x.fillRect(0, 0, bw, bh); return c; };
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const d0 = opt.dir ?? (LK.rim ? LK.rim.dir : [0, -1]) as [number, number];
  // 1) back light: a soft luminous halo BEHIND her, offset towards the light -> separates her from the set, never a line on her
  if (LK.rim && amt > 0 && opt.halo !== false) {   // halo = 2D separation; off when she stands IN a 3D world (Master-Prompt 13.12.)
    const Hc = tint(LK.rim.col), off = 0.012 * size * sc;
    g.globalCompositeOperation = "screen"; g.globalAlpha = 0.55 * LK.rim.a * amt;
    g.filter = `blur(${(0.03 * size * sc).toFixed(1)}px)`; g.drawImage(Hc, bx + d0[0] * off, by + d0[1] * off); g.filter = "none";
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  }
  g.drawImage(O, bx, by);
  // 2) form light: key light gradient on the lit side, cool form shadow on the far side (clipped to her pixels = volume, no outline)
  if (amt > 0) {
    const n = Math.hypot(d0[0], d0[1]) || 1, ux = d0[0] / n, uy = d0[1] / n, cx = bw / 2, cy = bh / 2, R = Math.max(bw, bh) / 2;
    const F = LK_buf("frm", bw, bh), x = F.getContext("2d")!;
    const gr = x.createLinearGradient(cx + ux * R, cy + uy * R, cx - ux * R * 0.2, cy - uy * R * 0.2);
    gr.addColorStop(0, opt.key ? opt.key.col : LK.rim ? LK.rim.col : "#ffffff"); gr.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = gr; x.fillRect(0, 0, bw, bh); x.globalCompositeOperation = "destination-in"; x.drawImage(O, 0, 0);
    g.globalCompositeOperation = "soft-light"; g.globalAlpha = 0.55 * amt; g.drawImage(F, bx, by);
    if (LK.bounce) {
      const B = LK_buf("bnc", bw, bh), y = B.getContext("2d")!;
      const gb = y.createLinearGradient(cx - ux * R, cy - uy * R, cx, cy); gb.addColorStop(0, LK.bounce.col); gb.addColorStop(1, "rgba(0,0,0,0)");
      y.fillStyle = gb; y.fillRect(0, 0, bw, bh); y.globalCompositeOperation = "destination-in"; y.drawImage(O, 0, 0);
      g.globalCompositeOperation = "soft-light"; g.globalAlpha = Math.min(1, LK.bounce.a * 2.2) * amt; g.drawImage(B, bx, by);
    }
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  }
  // 3) shared scene light (3D worlds): multiply with the light that reaches her (shade under trees, exposure of the set)
  //    + ground occlusion towards the paws. Pure lighting on top of the unchanged drawing (identity lock).
  if (opt.env) {
    const E = LK_buf("env", bw, bh), x = E.getContext("2d")!; x.clearRect(0, 0, bw, bh);
    x.fillStyle = opt.env.mul; x.fillRect(0, 0, bw, bh);
    if (opt.env.ao) { const ga = x.createLinearGradient(0, bh * 0.62, 0, bh); ga.addColorStop(0, "rgba(40,36,60,0)"); ga.addColorStop(1, `rgba(40,36,60,${opt.env.ao})`); x.fillStyle = ga; x.fillRect(0, 0, bw, bh); }
    x.globalCompositeOperation = "destination-in"; x.drawImage(O, 0, 0); x.globalCompositeOperation = "source-over";
    g.globalCompositeOperation = "multiply"; g.globalAlpha = opt.env.a; g.drawImage(E, bx, by); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  }
  g.restore();
  return r;
};

/** soft contact shadow + ambient occlusion pool (local space) */
const LK_contact = (g: G, x: number, y: number, w: number, a = 0.4) => {
  for (const [k, aa, fl] of [[1, a * 0.55, 0.18], [0.55, a, 0.12]] as [number, number, number][]) {
    const r = g.createRadialGradient(x, y, 0, x, y, w * k); r.addColorStop(0, `rgba(10,16,40,${aa})`); r.addColorStop(1, "rgba(10,16,40,0)");
    g.save(); g.translate(x, y); g.scale(1, fl); g.translate(-x, -y); g.fillStyle = r; g.beginPath(); g.arc(x, y, w * k, 0, 7); g.fill(); g.restore();
  }
};

// deterministic pseudo random (same frame -> same picture, no flicker between renders)
const LK_rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** floating dust motes / particles with depth: near ones big + soft, far ones small + sharp. Screen space. */
const LK_dust = (g: G, t: number, n: number, rgb: string, a: number, seed = 1) => {
  for (let i = 0; i < n; i++) {
    const z = LK_rnd(i * 3 + seed), sp = 8 + 22 * z;
    const x = (LK_rnd(i * 7 + seed) * 1180 + Math.sin(t * 0.4 + i) * 30 + t * sp * 0.6) % 1180 - 50;
    const y = (LK_rnd(i * 11 + seed) * 2020 - t * sp + 2020 * 4) % 2020 - 50;
    const r = 1.6 + 6.5 * z * z, tw = 0.55 + 0.45 * Math.sin(t * (1.2 + z) + i * 2.1);
    const gr = g.createRadialGradient(x, y, 0, x, y, r * (1.5 + 2 * z));
    gr.addColorStop(0, `rgba(${rgb},${(a * tw * (0.5 + 0.5 * (1 - z))).toFixed(3)})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * (1.5 + 2 * z), 0, 7); g.fill();
  }
};

/** screen-space finish: haze, visible light glows, dust, vignette. Call with the frame transform = CUR_S scale. */
const LK_finish = (g: G, t: number, o: { dust?: boolean; glow?: number; vig?: number } = {}) => {
  g.save(); g.setTransform(CUR_S, 0, 0, CUR_S, 0, 0);
  if (LK.haze) { const h = g.createLinearGradient(0, 0, 0, 1920); h.addColorStop(0, `rgba(${LK.haze.col},${LK.haze.a})`); h.addColorStop(0.55, `rgba(${LK.haze.col},0)`); g.fillStyle = h; g.fillRect(0, 0, 1080, 1920); }
  g.globalCompositeOperation = "screen";
  for (const L of LK.glow) {
    const k = (o.glow ?? 1) * (1 + LK_PULSE);
    const r = g.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.r); r.addColorStop(0, L.col); r.addColorStop(1, "rgba(0,0,0,0)");
    g.globalAlpha = clamp(L.a * k, 0, 1); g.fillStyle = r; g.fillRect(0, 0, 1080, 1920);
  }
  g.globalAlpha = 1;
  if (LK.dust && o.dust !== false) LK_dust(g, t, LK.dust.n, LK.dust.col, LK.dust.a);
  g.globalCompositeOperation = "source-over";
  const v = g.createRadialGradient(540, 980, 520, 540, 980, 1320); v.addColorStop(0, `rgba(${LK.vig.col},0)`); v.addColorStop(1, `rgba(${LK.vig.col},${LK.vig.a * (o.vig ?? 1)})`);
  g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
  g.restore();
};

/** foreground element drawn soft (depth of field): draw callback in local space, blurred once */
const LK_fg = (g: G, blurPx: number, draw: (g2: G) => void) => {
  const m = g.getTransform(), c = LK_buf("fg", Math.round(1080 * CUR_S), Math.round(1920 * CUR_S)), x = c.getContext("2d")!;
  x.setTransform(m); draw(x);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = `blur(${(blurPx * CUR_S).toFixed(1)}px)`; g.drawImage(c, 0, 0); g.filter = "none"; g.restore();
};
/** Licht-Ueberblendung innerhalb einer Einstellung (13.12.): Farben + Zahlen von Preset a nach b. Fuer Lichtzonen (Flur -> Garten). */
const LK_hex = (c: string) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const LK_mixCol = (a: string, b: string, u: number) => { const A = LK_hex(a), B = LK_hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, "0")).join(""); };
const LK_mix = (a: string, b: string, u: number): LKPreset => {
  const A = LK_PRESETS[a], B = LK_PRESETS[b], k = Math.max(0, Math.min(1, u)), L = (x: number, y: number) => x + (y - x) * k;
  return { ...A, name: a + ">" + b,
    set: { bright: L(A.set.bright, B.set.bright), sat: L(A.set.sat, B.set.sat), contrast: L(A.set.contrast, B.set.contrast), tint: LK_mixCol(A.set.tint, B.set.tint, k), tintA: L(A.set.tintA, B.set.tintA), hue: B.set.hue ?? A.set.hue, hueA: L(A.set.hueA ?? 0, B.set.hueA ?? 0) },
    rim: A.rim && B.rim ? { ...A.rim, col: LK_mixCol(A.rim.col, B.rim.col, k), a: L(A.rim.a, B.rim.a) } : (k < 0.5 ? A.rim : B.rim),
    bounce: A.bounce && B.bounce ? { col: LK_mixCol(A.bounce.col, B.bounce.col, k), a: L(A.bounce.a, B.bounce.a) } : (k < 0.5 ? A.bounce : B.bounce),
    glow: k < 0.5 ? A.glow : B.glow, vig: k < 0.5 ? A.vig : B.vig } as LKPreset;
};
