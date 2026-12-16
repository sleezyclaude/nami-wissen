// ===================== NAMI ALS KARTE IN DER 3D-WELT (2D-Seite zu W_actors / W_renderActors) =====================
// Zeichnet Nami (unveraendertes Rig) in eine eigene Leinwand in Bildschirmaufloesung, die world3d als Bildkarte an
// ihrem Fusspunkt in die Szene stellt. Kein Halo. Formlicht in der Farbe des Szenen-Hauptlichts (Licht, kein Filter).
// Ablauf pro Frame:  const a = NA_actor(...); W_actors(world, [a]); set3(...); GR_contact(...); NA_composite(g, world, cam, t)
const NA_CV: Record<string, HTMLCanvasElement> = {};
const NA_BOX = { l: 0.8, r: 0.8, t: 1.25, b: 0.12 };   // card extent around the foot, in units of Nami's size
/** foot = Bodenpunkt (m), heightM = Namis Groesse in Metern fuer size (0.85 wie bisher), lift = Hoehe ueber Boden (Sprung) */
const NA_actor = (id: string, cam: Cam, foot: V3, draw: (g2: G, at: { x: number; y: number; size: number }) => void,
  o: { heightM?: number; lift?: number; light?: V3; key?: { col: string; a: number }; env?: { mul: string; a: number; ao?: number }; shadow?: boolean; fog?: boolean } = {}): ActorIn => {
  const hM = o.heightM ?? 0.85, q = W_proj(cam, foot), size = q.ppm * hM, S = CUR_S;
  // keep the card's aspect when capping the canvas (a capped height alone stretched Nami and lifted her paws off the ground)
  const bw = size * (NA_BOX.l + NA_BOX.r) * S, bh = size * (NA_BOX.t + NA_BOX.b) * S, cap = Math.min(1, 2600 / bw, 3000 / bh);
  const W = Math.ceil(bw * cap), H = Math.ceil(bh * cap);
  let cv = NA_CV[id]; if (!cv) { cv = NA_CV[id] = document.createElement("canvas"); }
  if (cv.width !== W || cv.height !== H) { cv.width = Math.max(4, W); cv.height = Math.max(4, H); }
  const g = cv.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
  const k = cv.width / (size * (NA_BOX.l + NA_BOX.r)); g.setTransform(k, 0, 0, k, 0, 0);
  const at = { x: size * NA_BOX.l, y: size * NA_BOX.t, size };
  LK_char(g, [0, 0, size * (NA_BOX.l + NA_BOX.r), size * (NA_BOX.t + NA_BOX.b)], size, (g2) => draw(g2, at), { halo: false, key: o.key, env: o.env });
  const lift = o.lift ?? 0;
  return { id, canvas: cv, foot: [foot[0], foot[1] + lift, foot[2]], w: hM * (NA_BOX.l + NA_BOX.r), h: hM * (NA_BOX.t + NA_BOX.b),
    anchor: [NA_BOX.l / (NA_BOX.l + NA_BOX.r), NA_BOX.t / (NA_BOX.t + NA_BOX.b)], light: o.light, shadow: o.shadow, fog: o.fog };
};
/** actor pass (ungegradet, von der Welt verdeckt) ueber das fertige Set legen */
const NA_composite = (g: G, world: string, cam: Cam, t: number) => { g.drawImage(W_renderActors(world, cam, t), 0, 0, 1080, 1920); };
