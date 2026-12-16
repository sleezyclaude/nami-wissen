// ===================== GROUND CONTACT (Nami lebt IN der 3D-Welt) =====================
// Studio 13.12. nach Analyse Rick's Clips: Figuren wirken echt, weil (1) der Kontaktschatten in der
// Perspektive des Bodens liegt, (2) ein Schlagschatten in Lichtrichtung faellt, (3) Gras/Teppich VOR den
// Fuessen liegt, (4) Bodenlicht von unten auf die Figur zurueckstrahlt und die Pfoten leicht abgedunkelt sind.
// Alles nur Licht/Verdeckung. Namis Design (Form, Farben, Linien) bleibt unveraendert (Identity Lock).
// Braucht W_proj (world3d.ts), LK_char (look.ts). Konkatenierbar nach look.ts.

/** Punkte eines Kreises/Ellipse auf dem Boden (y = foot[1]) in Bildkoordinaten. Perspektivisch korrekt. */
const GR_ring = (cam: Cam, foot: V3, rx: number, rz: number, n = 28, off: [number, number] = [0, 0]) => {
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, q = W_proj(cam, [foot[0] + off[0] + Math.cos(a) * rx, foot[1] + 0.002, foot[2] + off[1] + Math.sin(a) * rz]);
    pts.push([q.x, q.y]);
  }
  return pts;
};
const GR_fillPts = (g: G, pts: [number, number][], col: string, blur: number) => {
  g.save(); g.globalCompositeOperation = "multiply"; g.filter = `blur(${blur.toFixed(1)}px)`; g.fillStyle = col;
  g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.restore();
};

/** Kontaktschatten: enger dunkler Kern (Ambient Occlusion unter den Pfoten) + weicher, breiter Hof.
 *  w = Breite der Figur in Metern. lift = Hoehe ueber dem Boden in Metern (Sprung -> Schatten schrumpft, wird heller). */
const GR_contact = (g: G, cam: Cam, foot: V3, w: number, a = 0.6, lift = 0) => {
  const k = 1 / (1 + lift * 6), q = W_proj(cam, foot), px = q.ppm * w, L = 1 + lift * 1.5;
  GR_fillPts(g, GR_ring(cam, foot, w * 0.72 * L, w * 0.36 * L), `rgba(60,50,85,${(a * 0.3 * k).toFixed(3)})`, px * 0.09);  // weicher Hof
  GR_fillPts(g, GR_ring(cam, foot, w * 0.46 * L, w * 0.2 * L), `rgba(40,30,60,${(a * 0.55 * k).toFixed(3)})`, px * 0.04);  // Halbschatten
  if (lift < 0.05) GR_fillPts(g, GR_ring(cam, foot, w * 0.32, w * 0.1), `rgba(20,14,30,${(a * 0.9).toFixed(3)})`, px * 0.015); // Kern direkt unter den Pfoten
};

/** Schlagschatten in Lichtrichtung (dir = [x,z] auf dem Boden, Laenge in Metern). Weich, zum Ende hin heller. */
const GR_cast = (g: G, cam: Cam, foot: V3, w: number, dir: [number, number], len: number, a = 0.35) => {
  const n = Math.hypot(dir[0], dir[1]) || 1, ux = dir[0] / n, uz = dir[1] / n, q = W_proj(cam, foot);
  for (let i = 0; i < 4; i++) {
    const s = (i + 0.5) / 4, cx = ux * len * s, cz = uz * len * s, rr = w * (0.42 - 0.12 * s);
    const pts: [number, number][] = [];
    for (let j = 0; j < 24; j++) {
      const b = (j / 24) * Math.PI * 2, el = Math.cos(b) * len * 0.22, sd = Math.sin(b) * rr;
      const p = W_proj(cam, [foot[0] + cx + ux * el - uz * sd, foot[1] + 0.001, foot[2] + cz + uz * el + ux * sd]); pts.push([p.x, p.y]);
    }
    GR_fillPts(g, pts, `rgba(40,34,70,${(a * (1 - s * 0.7) * 0.5).toFixed(3)})`, q.ppm * w * (0.05 + 0.1 * s));
  }
};

/** Farbe des Bodens direkt neben der Figur (aus dem schon gerenderten Set) -> fuer Bodenlicht */
const GR_sample = (g: G, x: number, y: number, r: number) => {
  const T = g.getTransform(), X = Math.round(T.a * x + T.e), Y = Math.round(T.d * y + T.f), R = Math.max(2, Math.round(T.a * r));
  const W = g.canvas.width, H = g.canvas.height, x0 = Math.max(0, Math.min(W - 1, X - R)), y0 = Math.max(0, Math.min(H - 1, Y));
  const d = g.getImageData(x0, y0, Math.min(2 * R, W - x0), Math.min(Math.max(2, R / 2), H - y0)).data;
  let rr = 0, gg = 0, bb = 0, n = 0; for (let i = 0; i < d.length; i += 16) { rr += d[i]; gg += d[i + 1]; bb += d[i + 2]; n++; }
  return n ? [rr / n, gg / n, bb / n] : [128, 128, 128];
};

let GR_buf: HTMLCanvasElement | null = null, GR_mk: HTMLCanvasElement | null = null;
/** Nami MIT Bodenverbindung zeichnen: LK_char + Bodenlicht von unten (Bodenfarbe, soft-light) + abgedunkelte Pfoten.
 *  bbox wie bei LK_char, footY = Bildzeile der Pfoten. Nur Licht, keine Formaenderung. */
const GR_char = (g: G, bbox: [number, number, number, number], size: number, footY: number, draw: (g2: G) => void, o: { bounce?: number; ao?: number } = {}) => {
  const W = g.canvas.width, H = g.canvas.height;
  if (!GR_buf || GR_buf.width !== W || GR_buf.height !== H) { GR_buf = document.createElement("canvas"); GR_buf.width = W; GR_buf.height = H; }
  const floor = GR_sample(g, (bbox[0] + bbox[2]) / 2, footY + size * 0.02, (bbox[2] - bbox[0]) * 0.6);
  const b = GR_buf.getContext("2d")!; b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, W, H); b.setTransform(g.getTransform());
  const r = LK_char(b, bbox, size, draw);
  b.save(); b.globalCompositeOperation = "source-atop";
  const h = footY - bbox[1];
  // Bodenlicht: Farbe des Bodens strahlt von unten zurueck (unteres Drittel)
  const gb = b.createLinearGradient(0, footY, 0, footY - h * 0.25);
  gb.addColorStop(0, `rgba(${floor.map(Math.round).join(",")},${(o.bounce ?? 0.3).toFixed(2)})`); gb.addColorStop(1, `rgba(${floor.map(Math.round).join(",")},0)`);
  b.globalCompositeOperation = "soft-light"; b.fillStyle = gb; b.fillRect(bbox[0], bbox[1], bbox[2] - bbox[0], h + size);
  // Okklusion: Pfoten dort, wo sie den Boden beruehren, leicht dunkler
  b.globalCompositeOperation = "source-atop";
  const ga = b.createLinearGradient(0, footY, 0, footY - h * 0.07);
  ga.addColorStop(0, `rgba(25,18,40,${(o.ao ?? 0.32).toFixed(2)})`); ga.addColorStop(1, "rgba(25,18,40,0)");
  b.fillStyle = ga; b.fillRect(bbox[0], bbox[1], bbox[2] - bbox[0], h + size);
  b.restore();
  // Halo (Lichtkranz um Nami) zum Boden hin ausblenden: Pfoten stehen IM Set, nicht als Aufkleber davor
  if (!GR_mk || GR_mk.width !== W || GR_mk.height !== H) { GR_mk = document.createElement("canvas"); GR_mk.width = W; GR_mk.height = H; }
  const m = GR_mk.getContext("2d")!; m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, W, H); m.setTransform(g.getTransform());
  const gm = m.createLinearGradient(0, footY + size * 0.1, 0, footY - h * 0.35); gm.addColorStop(0, "rgba(0,0,0,1)"); gm.addColorStop(1, "rgba(0,0,0,0)");
  m.fillStyle = gm; m.fillRect(bbox[0] - size, footY - h * 0.4, bbox[2] - bbox[0] + 2 * size, h * 0.4 + size * 0.3);
  m.globalCompositeOperation = "destination-out"; draw(m); m.globalCompositeOperation = "source-over";
  b.save(); b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = "destination-out"; b.drawImage(GR_mk, 0, 0); b.restore();
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(GR_buf, 0, 0); g.restore();
  return r;
};

/** Grashalme / Teppichfasern VOR den Pfoten (deterministisch, wehen leicht). Nach Nami zeichnen.
 *  kind "grass" | "rug". Halme stehen auf dem Boden in einem Streifen vor der Figur (Richtung Kamera). */
const GR_tufts = (g: G, cam: Cam, foot: V3, w: number, t: number, kind: "grass" | "rug" = "grass", n = 70, cols = ["#3f7a3a", "#5c9b47", "#7cb85a", "#2e5e2f"]) => {
  const cz = cam.pos[2] > foot[2] ? 1 : -1, cx = cam.pos[0] - foot[0], czz = cam.pos[2] - foot[2], L = Math.hypot(cx, czz) || 1;
  const fx = cx / L, fz = czz / L, sx = -fz, sz = fx; void cz;
  for (let i = 0; i < n; i++) {
    const r1 = LK_rnd(i * 5.3 + 1), r2 = LK_rnd(i * 9.1 + 2), r3 = LK_rnd(i * 2.7 + 3);
    const along = (r1 - 0.5) * w * 1.6, front = 0.02 + r2 * w * 0.35;
    const base: V3 = [foot[0] + sx * along + fx * front, foot[1], foot[2] + sz * along + fz * front];
    const hgt = kind === "grass" ? w * (0.10 + 0.16 * r3) : w * (0.02 + 0.025 * r3);
    const sway = Math.sin(t * 1.6 + i * 0.7) * hgt * 0.18 + (r3 - 0.5) * hgt * 0.5;
    const tip: V3 = [base[0] + sx * sway, base[1] + hgt, base[2] + sz * sway];
    const p0 = W_proj(cam, base), p1 = W_proj(cam, tip), wid = Math.max(1.2, p0.ppm * w * (kind === "grass" ? 0.012 : 0.008));
    const bw2 = wid * 2.2, mx = (p0.x + p1.x) / 2 + (p1.x - p0.x) * 0.25, my = (p0.y + p1.y) / 2;
    g.save(); g.fillStyle = cols[i % cols.length];
    g.beginPath(); g.moveTo(p0.x - bw2, p0.y); g.quadraticCurveTo(mx - bw2 * 0.4, my, p1.x, p1.y); g.quadraticCurveTo(mx + bw2 * 0.4, my, p0.x + bw2, p0.y); g.closePath(); g.fill(); g.restore();
  }
};

/** Schnee-/Sandrand: weiche Klumpen VOR den Pfoten, Pfoten sinken ein paar cm ein. Nach Nami zeichnen.
 *  Farbe kommt aus dem (gegradeten) Boden selbst -> passt immer zum Look. */
const GR_sink = (g: G, cam: Cam, foot: V3, w: number, n = 8) => {
  const cx = cam.pos[0] - foot[0], cz = cam.pos[2] - foot[2], L = Math.hypot(cx, cz) || 1, fx = cx / L, fz = cz / L, sx = -fz, sz = fx;
  const q0 = W_proj(cam, [foot[0] + fx * w * 0.5, foot[1], foot[2] + fz * w * 0.5]), fl = GR_sample(g, q0.x, q0.y, q0.ppm * w * 0.5);
  const lit = fl.map((v) => Math.round(Math.min(255, v * 1.22 + 18))).join(","), base = fl.map(Math.round).join(",");
  for (let i = 0; i < n; i++) {
    const u = (i / (n - 1) - 0.5) * w * 0.95, r = w * (0.07 + 0.04 * LK_rnd(i * 3.1 + 7)), fr = w * (0.04 + 0.05 * LK_rnd(i * 1.7));
    const c: V3 = [foot[0] + sx * u + fx * fr, foot[1], foot[2] + sz * u + fz * fr];
    const p = W_proj(cam, c), top = W_proj(cam, [c[0], c[1] + r * 0.45, c[2]]), rx = p.ppm * r, ry = Math.max(2, p.y - top.y);
    g.save(); g.beginPath(); g.ellipse(p.x, p.y, rx, ry, 0, Math.PI, 0); g.closePath(); g.clip();
    g.fillStyle = `rgb(${base})`; g.fillRect(p.x - rx, p.y - ry, rx * 2, ry);                         // Schattenseite
    g.fillStyle = `rgb(${lit})`; g.beginPath(); g.ellipse(p.x - rx * 0.12, p.y - ry * 0.12, rx * 0.86, ry * 0.86, 0, 0, Math.PI * 2); g.fill(); // Lichtseite (Cel)
    g.restore();
  }
};
