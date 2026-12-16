// ---------- fx2d (Projekt A, Upgrade 16.12.): Easing-Tabelle, Feder, Drift-Kamera, Ebenen-Unschärfe, Staub, Morph, Übergänge ----------
// Libraries (MIT): bezier-easing (Kurven wie CSS/After Effects), simplex-noise (organisches Driften), flubber (Form-Morph).
import BezierEasing from "bezier-easing";
import { createNoise2D } from "simplex-noise";
import { interpolate as flubInterp } from "flubber";
/** Linienstärken-Hierarchie: Nami (dog.ts, fest) > Figuren/Objekte > Grafik > Hintergrund */
const LW = { fig: 7, prop: 6, gfx: 5, bg: 3 };
const INK_BG = "rgba(42,26,48,0.55)";
/** Easing-Tabelle (cubic-bezier), überall statt linear */
const EZ = {
  quintIO: BezierEasing(0.83, 0, 0.17, 1),
  quintO: BezierEasing(0.22, 1, 0.36, 1),
  cubicIO: BezierEasing(0.65, 0, 0.35, 1),
  backO: BezierEasing(0.34, 1.56, 0.64, 1),
  softIO: BezierEasing(0.45, 0, 0.55, 1),
};
const ez = (f: (x: number) => number, x: number) => f(clamp(x));
/** gedämpfte Feder 0 -> 1 mit Nachschwingen (f Hz, z Dämpfung) */
const springTo = (t: number, f = 2.2, z = 0.5) => spring(t, f, z);
/** Feder-Ausschlag um 0 (Impuls): für Nachschwingen nach einer Bewegung */
const springKick = (t: number, f = 2.4, z = 0.35) => (t <= 0 ? 0 : Math.exp(-z * 2 * Math.PI * f * t) * Math.sin(2 * Math.PI * f * Math.sqrt(1 - z * z) * t));
// deterministisches Rauschen (fester Startwert)
let _seed = 27; const rand27 = () => { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; };
const NZ = createNoise2D(rand27);
/** Drift-Kamera: ruhiges seitliches Schweben (Parallax entsteht in der 3D-Kulisse) + leichte Fahrt. Nami fährt per Glue mit. */
const floatCam = (c: Cam, t: number, amp = 0.05, push = 0.03, seed = 0): Cam => {
  const k = GLUE_SHOT >= 0 ? GLUE_SHOT : shotOf(t), k0 = PUSH_FROM[k] ?? k, u = ez(EZ.softIO, (t - SH[k0]) / (T1(k) - SH[k0]));
  const fx = c.look[0] - c.pos[0], fy = c.look[1] - c.pos[1], fz = c.look[2] - c.pos[2], L = Math.hypot(fx, fy, fz);
  const rx = -fz / Math.hypot(fx, fz), rz = fx / Math.hypot(fx, fz);
  const dx = amp * NZ(t * 0.22, 3.1 + seed), dy = amp * 0.35 * NZ(t * 0.18, 7.7 + seed);
  const f = 1 - push * u;
  const pos: V3 = [c.look[0] - fx * f + rx * dx, c.look[1] - fy * f + dy, c.look[2] - fz * f + rz * dx];
  const look: V3 = [c.look[0] + rx * dx, c.look[1] + dy, c.look[2] + rz * dx];
  void L; return { ...c, pos, look, _base: c, _f: f, _dx: dx, _dy: dy } as Cam;
};
/** Bildschirm-Versatz einer Ebene in Tiefe-Faktor p (1 = Nami-Ebene, >1 = Vordergrund) aus der aktuellen Drift */
let PAR = { x: 0, y: 0 };
const parallax = (g: G, p: number) => g.translate(PAR.x * (p - 1), PAR.y * (p - 1));
// ---------- Ebenen-Unschärfe (Rack-Focus / Tiefenunschärfe) ----------
const LBUF: Record<string, HTMLCanvasElement> = {};
const lbuf = (k: string) => { const w = Math.round(1080 * CUR_S), h = Math.round(1920 * CUR_S); let c = LBUF[k]; if (!c || c.width !== w) { c = document.createElement("canvas"); c.width = w; c.height = h; LBUF[k] = c; } return c; };
/** zeichnet fn in eine eigene Ebene und legt sie mit Unschärfe blur (px im 1080er Raster) auf g */
const layerBlur = (g: G, blur: number, fn: (b: G) => void, key = "L") => {
  if (blur < 0.3) { fn(g); return; }
  const c = lbuf(key), b = c.getContext("2d")!; b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, c.width, c.height);
  b.setTransform(g.getTransform()); b.save(); fn(b); b.restore();
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = `blur(${(blur * CUR_S).toFixed(1)}px)`; g.drawImage(c, 0, 0); g.filter = "none"; g.restore();
};
/** Rack-Focus-Wert: von a nach b zwischen t0 und t0+d (weich) */
const rack = (t: number, t0: number, d: number, a: number, b: number) => lerp(a, b, ez(EZ.cubicIO, (t - t0) / d));
// ---------- Atmosphäre ----------
/** Staub im Lichtkegel: feine, langsam treibende Partikel (organisch per Rauschen), nur im Kegel sichtbar */
const dust = (g: G, t: number, cx: number, cy: number, r: number, n = 34, o = 1, par = 1.15) => {
  g.save(); parallax(g, par); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const bx = ((i * 7919) % 1000) / 1000, by = ((i * 104729) % 1000) / 1000;
    const x = cx + (bx - 0.5) * 2 * r + 40 * NZ(i * 3.3, t * 0.15), y = cy + (by - 0.5) * 2 * r * 1.3 + 50 * NZ(i * 5.1 + 9, t * 0.12) - 18 * t;
    const yy = cy - r * 1.3 + ((((y - (cy - r * 1.3)) % (2.6 * r)) + 2.6 * r) % (2.6 * r));
    const d = Math.hypot((x - cx) / r, (yy - cy) / (r * 1.3)); if (d > 1) continue;
    const a = o * 0.5 * (1 - d) * (0.6 + 0.4 * Math.sin(t * 1.3 + i));
    const s = 2 + (i % 3) * 1.6;
    const gr = g.createRadialGradient(x, yy, 0, x, yy, s * 3); gr.addColorStop(0, `rgba(255,236,190,${a.toFixed(3)})`); gr.addColorStop(1, "rgba(255,236,190,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, yy, s * 3, 0, 7); g.fill();
  }
  g.restore();
};
/** warmer Lichtkegel von oben (Hängelampe) */
const lampCone = (g: G, x: number, y: number, w: number, h: number, o = 0.22) => {
  g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, `rgba(255,214,150,${o})`); gr.addColorStop(1, "rgba(255,214,150,0)");
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - w * 0.12, y); g.lineTo(x + w * 0.12, y); g.lineTo(x + w * 0.5, y + h); g.lineTo(x - w * 0.5, y + h); g.closePath(); g.fill(); g.restore();
};
/** Kontaktschatten (Ambient Occlusion) unter einem Objekt */
const contact = (g: G, x: number, y: number, w: number, a = 0.3) => softShadow(g, x, y, w, a, 0.12);
/** unscharfe Vordergrund-Elemente am Bildrand (Kerze, Glas), mit Parallax */
const fgCandle = (g: G, t: number, x: number, y: number, s: number, blur = 10, par = 1.5) => layerBlur(g, blur, (b) => { b.save(); parallax(b, par); candle(b, x, y, s, t); b.restore(); }, "FG");
const fgGlass = (g: G, x: number, y: number, s: number, blur = 10, par = 1.5) => layerBlur(g, blur, (b) => { b.save(); parallax(b, par); b.translate(x, y); b.scale(s, s);
  b.beginPath(); b.moveTo(-60, -260); b.lineTo(60, -260); b.lineTo(42, -60); b.quadraticCurveTo(0, -30, -42, -60); b.closePath(); b.fillStyle = "rgba(220,235,255,0.35)"; b.fill(); b.lineWidth = 6; b.strokeStyle = "rgba(255,255,255,0.7)"; b.stroke();
  b.beginPath(); b.moveTo(-48, -170); b.lineTo(48, -170); b.lineTo(40, -70); b.quadraticCurveTo(0, -48, -40, -70); b.closePath(); b.fillStyle = "rgba(170,30,60,0.75)"; b.fill();
  b.fillStyle = "rgba(220,235,255,0.5)"; b.fillRect(-6, -40, 12, 170); b.beginPath(); b.ellipse(0, 135, 70, 16, 0, 0, 7); b.fill(); b.restore(); }, "FG");
/** Vignette (weich) */
const vign2 = (g: G, a = 0.32) => { g.save(); g.setTransform(CUR_S, 0, 0, CUR_S, 0, 0); const v = g.createRadialGradient(540, 980, 620, 540, 980, 1250); v.addColorStop(0, "rgba(12,8,30,0)"); v.addColorStop(1, `rgba(12,8,30,${a})`); g.fillStyle = v; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// ---------- Erklär-VFX ----------
/** Puls-Wellen (Geräusch, Belohnung): Ringe laufen aus x,y */
const pulseRings = (g: G, t: number, t0: number, x: number, y: number, r: number, col = "255,210,63", n = 3) => {
  for (let i = 0; i < n; i++) { const u = (t - t0 - i * 0.16) / 0.8; if (u < 0 || u > 1) continue; const e = ez(EZ.quintO, u);
    g.save(); g.globalAlpha *= 1 - u; g.lineWidth = 14 * (1 - u) + 3; g.strokeStyle = `rgb(${col})`; g.beginPath(); g.arc(x, y, r * (0.4 + 0.9 * e), 0, 7); g.stroke(); g.restore(); }
};
/** Hervorhebungs-Ring, zeichnet sich in 0,35 s */
const hiRing = (g: G, t: number, t0: number, x: number, y: number, rx: number, ry: number, col = "#ffd23f") => {
  const u = ez(EZ.quintO, (t - t0) / 0.35); if (u <= 0) return; g.save(); g.lineCap = "round"; g.lineWidth = 12; g.strokeStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, -0.12, -1.6, -1.6 + u * Math.PI * 2.05); g.stroke(); g.restore();
};
/** leuchtende Bahn (Belohnungs-Signal) entlang einer Kurve, Kopf läuft von 0 nach 1 */
const lightPath = (g: G, pts: P2[], u: number, col = "255,214,90") => {
  if (u <= 0) return; const N = 40, pt = (s: number): P2 => { const n = pts.length - 1, i = Math.min(n - 1, Math.floor(s * n)), f = s * n - i; const a = pts[i], b = pts[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
  g.save(); g.lineCap = "round"; g.globalCompositeOperation = "lighter";
  for (const [w, a] of [[34, 0.18], [16, 0.45], [6, 0.95]] as [number, number][]) { g.beginPath(); for (let i = 0; i <= N; i++) { const s = Math.min(u, i / N); const p = pt(s); if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); } g.lineWidth = w; g.strokeStyle = `rgba(${col},${a})`; g.stroke(); }
  const h = pt(Math.min(1, u)); const gr = g.createRadialGradient(h[0], h[1], 0, h[0], h[1], 50); gr.addColorStop(0, `rgba(${col},0.95)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(h[0], h[1], 50, 0, 7); g.fill();
  g.restore();
};
// ---------- Morph (flubber) ----------
const MORPH_CACHE: Record<string, (u: number) => string> = {};
const morphPath = (key: string, a: string, b: string, u: number) => { let f = MORPH_CACHE[key]; if (!f) { f = flubInterp(a, b, { maxSegmentLength: 6 }); MORPH_CACHE[key] = f; } return new Path2D(f(clamp(u))); };
const rrPath = (x: number, y: number, w: number, h: number, r: number) => { r = Math.min(r, w / 2, h / 2); return `M${x + r},${y} H${x + w - r} A${r},${r} 0 0 1 ${x + w},${y + r} V${y + h - r} A${r},${r} 0 0 1 ${x + w - r},${y + h} H${x + r} A${r},${r} 0 0 1 ${x},${y + h - r} V${y + r} A${r},${r} 0 0 1 ${x + r},${y} Z`; };
const ellPath = (x: number, y: number, rx: number, ry: number) => `M${x - rx},${y} A${rx},${ry} 0 1 0 ${x + rx},${y} A${rx},${ry} 0 1 0 ${x - rx},${y} Z`;
// ---------- Übergänge (zusätzlich zu studio/lib/transitions.ts) ----------
/** Rute-Wisch: Namis Rute fegt von rechts nach links durchs Bild und deckt B auf */
const TR_tail = (g: G, u: number, A: DrawFn, B: DrawFn) => {
  const e = ez(EZ.quintIO, u), cA = trShot("A", A), cB = trShot("B", B), fx = lerp(1500, -520, e);
  g.drawImage(cA, 0, 0, 1080, 1920);
  const front = (b: G | Path2D) => { b.moveTo(fx + 120, -40); b.bezierCurveTo(fx - 160, 500, fx + 260, 1300, fx - 40, 1980); b.lineTo(1400, 1980); b.lineTo(1400, -40); b.closePath(); };
  g.save(); g.beginPath(); front(g); g.clip(); g.drawImage(cB, 0, 0, 1080, 1920); g.restore();
  // die Rute selbst: dicker Fellstreifen entlang der Front, cremefarbene Spitze, Tinte
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  const path = () => { g.beginPath(); g.moveTo(fx + 120, -60); g.bezierCurveTo(fx - 160, 500, fx + 260, 1300, fx - 40, 1990); };
  path(); g.lineWidth = 300; g.strokeStyle = INK; g.stroke(); path(); g.lineWidth = 282; g.strokeStyle = MOCHI.fur; g.stroke();
  path(); g.lineWidth = 150; g.strokeStyle = MOCHI.cream; g.globalAlpha = 0.9; g.stroke(); g.globalAlpha = 1;
  g.strokeStyle = "rgba(180,93,38,0.35)"; g.lineWidth = 6; for (let i = 0; i < 9; i++) { g.beginPath(); const y = -40 + i * 230, x = fx + 60 * Math.sin(i * 1.7) + (i % 2 ? 80 : -80); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y + 60, x - 10, y + 120); g.stroke(); }
  g.restore();
};
/** Schwenk nach unten (unter den Tisch): A gleitet nach oben weg, B kommt von unten, Bewegungsunschärfe */
const TR_tilt = (g: G, u: number, A: DrawFn, B: DrawFn) => {
  const e = ez(EZ.quintIO, u), cA = trShot("A", A), cB = trShot("B", B), off = -1920 * e, n = 6, sp = 1920 * 0.05 * Math.sin(Math.PI * e);
  for (let i = 0; i < n; i++) { const d = off - sp * (i / (n - 1) - 0.5) * 2; g.save(); g.globalAlpha *= i === 0 ? 1 : 1 / (i + 1); g.drawImage(cA, 0, d, 1080, 1920); g.drawImage(cB, 0, d + 1920, 1080, 1920); g.restore(); }
};
