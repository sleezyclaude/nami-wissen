// ===================== LICHT-LINIEN IM 3D-RAUM (Rick's-Clips-Prinzip: Erklaerung als Licht in der Welt) =====================
// Schall, Geruch, Nervensignal, Blickrichtung: eine leuchtende Bahn durch 3D-Punkte, perspektivisch projiziert
// (nah = dick, fern = duenn), mit wanderndem Kopf und auslaufendem Schweif. Braucht W_proj, crV (camera.ts).
/** pts = 3D-Stuetzpunkte; head 0..1 = Fortschritt; tail = Laenge des Schweifs (Anteil); wave = Schall-Welligkeit in m */
const LP_draw = (g: G, cam: Cam, pts: V3[], head: number, o: { tail?: number; w?: number; col?: string; glow?: string; wave?: number; t?: number; n?: number; maxR?: number } = {}) => {
  if (head <= 0) return; const tail = o.tail ?? 0.35, n = o.n ?? 90, w = o.w ?? 0.03, wave = o.wave ?? 0, t = o.t ?? 0;
  const h = Math.min(1, head), a0 = Math.max(0, h - tail), seg: { x: number; y: number; r: number; a: number; d: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const u = a0 + (h - a0) * (i / n), p = crV(pts as number[][], u), q0 = crV(pts as number[][], Math.min(1, u + 0.01));
    const dx = q0[0] - p[0], dz = q0[2] - p[2], L = Math.hypot(dx, dz) || 1, s = Math.sin(u * 60 - t * 14) * wave;
    const pp = W_proj(cam, [p[0] - (dz / L) * s, p[1] + s * 0.6, p[2] + (dx / L) * s]); if (pp.d < 0.05) continue;
    seg.push({ x: pp.x, y: pp.y, r: Math.min(o.maxR ?? 9, Math.max(1, pp.ppm * w)), a: Math.pow(i / n, 1.6), d: pp.d });
  }
  if (seg.length < 2) return;
  g.save(); g.lineCap = "round"; g.globalCompositeOperation = "screen";
  for (const [k, col, al] of [[3.2, o.glow ?? "rgba(255,190,110,1)", 0.22], [1.4, o.glow ?? "rgba(255,210,150,1)", 0.45], [0.55, o.col ?? "#fff6e0", 1]] as [number, string, number][]) {
    g.strokeStyle = col;
    for (let i = 1; i < seg.length; i++) { const A = seg[i - 1], B = seg[i]; g.globalAlpha = al * B.a; g.lineWidth = B.r * k; g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.stroke(); }
  }
  if (head < 1.0) { const H = seg[seg.length - 1], gr = g.createRadialGradient(H.x, H.y, 0, H.x, H.y, Math.min(H.r * 6, 46)); gr.addColorStop(0, "rgba(255,250,235,1)"); gr.addColorStop(1, "rgba(255,200,120,0)"); g.globalAlpha = 1; g.fillStyle = gr; g.beginPath(); g.arc(H.x, H.y, Math.min(H.r * 6, 46), 0, 7); g.fill(); }
  g.restore();
};
/** Position des Kopfes (fuer Ereignisse: "Linie erreicht das Ohr") */
const LP_at = (pts: V3[], u: number): V3 => crV(pts as number[][], clamp(u)) as V3;
