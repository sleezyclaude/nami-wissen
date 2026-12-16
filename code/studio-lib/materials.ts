// Nami Studio · materials.ts (ES module) · glaubwuerdige Oberflaechen fuer realistischere 3D-Welten (13.12.2026)
// Prozedurale Texturen (deterministisch, keine Downloads): Farbe + Hoehe -> Normal-Map, PBR (MeshStandardMaterial).
// Holz, Stein, Erde, Gras-Boden, Putz, Rinde, Laub. Nami bleibt 2D; das hier ist nur die Welt.
import * as THREE from "three";

const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
// tileable value noise (period p) + fbm
const vnoise = (x: number, y: number, p: number, seed: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const h = (a: number, b: number) => rnd((((a % p) + p) % p) * 57 + (((b % p) + p) % p) * 131 + seed * 977, seed);
  const s = (t: number) => t * t * (3 - 2 * t), u = s(xf), v = s(yf);
  return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v;
};
export const fbm = (x: number, y: number, p: number, seed = 1, oct = 5) => { let a = 0, w = 0.5, f = 1, n = 0; for (let o = 0; o < oct; o++) { a += w * vnoise(x * f, y * f, p * f, seed + o); n += w; w *= 0.5; f *= 2; } return a / n; };

type Tex = { map: THREE.CanvasTexture; normal: THREE.CanvasTexture; rough: THREE.CanvasTexture };
const toTex = (c: HTMLCanvasElement, rep: [number, number], srgb: boolean) => {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
};
/** build colour + height + roughness from a per-pixel function, derive the normal map from the height */
export const procTex = (N: number, fn: (u: number, v: number) => { c: [number, number, number]; h: number; r: number }, rep: [number, number] = [1, 1], strength = 2.5): Tex => {
  const cc = document.createElement("canvas"), hc = new Float32Array(N * N), rc = document.createElement("canvas"), nc = document.createElement("canvas");
  for (const c of [cc, rc, nc]) { c.width = c.height = N; }
  const ci = cc.getContext("2d")!.createImageData(N, N), ri = rc.getContext("2d")!.createImageData(N, N), ni = nc.getContext("2d")!.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = fn(x / N, y / N), i = (y * N + x) * 4; hc[y * N + x] = o.h;
    ci.data[i] = o.c[0]; ci.data[i + 1] = o.c[1]; ci.data[i + 2] = o.c[2]; ci.data[i + 3] = 255;
    const r = Math.round(255 * Math.max(0, Math.min(1, o.r))); ri.data[i] = ri.data[i + 1] = ri.data[i + 2] = r; ri.data[i + 3] = 255;
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const H = (a: number, b: number) => hc[(((b + N) % N) * N) + ((a + N) % N)];
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength, l = Math.hypot(dx, dy, 1), i = (y * N + x) * 4;
    ni.data[i] = Math.round(127.5 * (1 - dx / l)); ni.data[i + 1] = Math.round(127.5 * (1 + dy / l)); ni.data[i + 2] = Math.round(255 / l); ni.data[i + 3] = 255;
  }
  cc.getContext("2d")!.putImageData(ci, 0, 0); rc.getContext("2d")!.putImageData(ri, 0, 0); nc.getContext("2d")!.putImageData(ni, 0, 0);
  return { map: toTex(cc, rep, true), normal: toTex(nc, rep, false), rough: toTex(rc, rep, false) };
};
const hex = (s: string): [number, number, number] => { const n = parseInt(s.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mixc = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const sat = (x: number) => Math.max(0, Math.min(1, x));

/** Holz: Maserung entlang v, Bretter mit Fugen (boards = Anzahl quer) */
export const woodTex = (base = "#8a5a3c", dark = "#5b3a26", boards = 4, rep: [number, number] = [1, 1]) => procTex(512, (u, v) => {
  const b = Math.floor(u * boards), bu = u * boards - b, seed = b * 7 + 3;
  const grain = fbm(bu * 2 + b * 3.3, v * 24, 64, seed, 4), ring = 0.5 + 0.5 * Math.sin((bu * 9 + fbm(bu * 3, v * 3, 16, seed, 3) * 6) * 3.1);
  const gap = bu < 0.02 || bu > 0.98 ? 1 : 0, t = sat(0.25 + 0.5 * grain + 0.25 * ring * 0.6 + (rnd(b, 9) - 0.5) * 0.25);
  const c = mixc(hex(dark), hex(base), t), cg = gap ? mixc(c, [30, 18, 14], 0.8) : c;
  return { c: cg, h: gap ? 0 : 0.5 + 0.25 * grain + 0.1 * ring, r: 0.72 + 0.15 * grain };
}, rep, 3);
/** Naturstein-Platten / Kopfstein */
export const stoneTex = (base = "#9a958e", dark = "#5f5b57", rep: [number, number] = [1, 1]) => procTex(512, (u, v) => {
  const n = fbm(u * 6, v * 6, 6, 21, 5), cr = Math.abs(fbm(u * 3, v * 3, 3, 33, 4) - 0.5) < 0.012 ? 1 : 0, sp = rnd(Math.floor(u * 400) + Math.floor(v * 400) * 400, 2) > 0.985 ? 1 : 0;
  const c = mixc(hex(dark), hex(base), sat(0.2 + 0.9 * n)), c2 = cr ? mixc(c, [40, 36, 34], 0.6) : sp ? mixc(c, [230, 228, 220], 0.4) : c;
  return { c: c2, h: n - cr * 0.4, r: 0.85 };
}, rep, 4);
/** Erde / Weg: Kruemel, kleine Steine, Feuchtigkeitsflecken */
export const dirtTex = (base = "#8b6a4c", dark = "#4e3a2a", rep: [number, number] = [1, 1]) => procTex(512, (u, v) => {
  const n = fbm(u * 8, v * 8, 8, 41, 5), pb = fbm(u * 40, v * 40, 40, 43, 2), peb = pb > 0.78 ? (pb - 0.78) * 4 : 0;
  const c = mixc(mixc(hex(dark), hex(base), sat(0.15 + n)), [178, 168, 150], sat(peb * 0.9));
  return { c, h: n * 0.6 + peb * 0.8, r: 0.95 - peb * 0.2 };
}, rep, 4);
/** Rasen-Boden unter den Halmen (dunkler, faserig, Kleeflecken) */
export const turfTex = (rep: [number, number] = [1, 1]) => procTex(512, (u, v) => {
  const n = fbm(u * 10, v * 10, 10, 51, 5), f = fbm(u * 80, v * 20, 80, 53, 2), cl = fbm(u * 4, v * 4, 4, 55, 3);
  const c = mixc(mixc([52, 96, 40], [108, 150, 66], sat(n * 0.9 + f * 0.3)), [130, 140, 70], sat((cl - 0.6) * 2));
  return { c, h: f * 0.7 + n * 0.3, r: 0.9 };
}, rep, 2);
/** Putz / Hauswand */
export const plasterTex = (base = "#d9c7b0", rep: [number, number] = [1, 1]) => procTex(512, (u, v) => {
  const n = fbm(u * 12, v * 12, 12, 61, 5), d = fbm(u * 2, v * 3, 2, 63, 3);
  return { c: mixc(mixc(hex(base), [150, 130, 115], sat(d * 0.5 - 0.1)), [255, 250, 240], (n - 0.5) * 0.25), h: n, r: 0.9 };
}, rep, 1.5);
/** Rinde */
export const barkTex = (rep: [number, number] = [1, 1]) => procTex(256, (u, v) => {
  const n = fbm(u * 6, v * 1.5, 6, 71, 5), s = Math.abs(Math.sin((u * 10 + n * 2) * Math.PI));
  return { c: mixc([52, 38, 30], [118, 92, 70], sat(s * 0.7 + n * 0.4)), h: s * 0.6 + n * 0.4, r: 0.95 };
}, rep, 5);

export const std = (t: Tex | null, o: { col?: string; rough?: number; metal?: number; ns?: number; emissive?: string; ei?: number } = {}) => {
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.col ?? "#ffffff"), roughness: o.rough ?? 1, metalness: o.metal ?? 0 });
  if (t) { m.map = t.map; m.normalMap = t.normal; m.normalScale = new THREE.Vector2(o.ns ?? 0.8, o.ns ?? 0.8); m.roughnessMap = t.rough; }
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; }
  return m;
};

// ---------- Gras als echte 3D-Halme (InstancedMesh), Wind + Ausweichen um eine Figur im Shader ----------
export type GrassU = { uTime: { value: number }; uActor: { value: THREE.Vector3 }; uR: { value: number } };
export const grassField = (parent: THREE.Object3D, area: [number, number, number, number], density: number, keep: (x: number, z: number) => number, o: { h?: number; seed?: number; w?: number } = {}) => {
  const H = o.h ?? 0.16, seed = o.seed ?? 3, BW = o.w ?? 0.015;
  // blade: 4 segments, tapering, slight bend; vertex colour dark root -> sunlit tip
  const seg = 4, pos: number[] = [], col: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, w = BW * (1 - t * 0.9), y = t, bend = 0.25 * t * t;
    pos.push(-w, y, bend * 0.4, w, y, bend * 0.4);
    const c = mixc([26, 60, 28], [92, 156, 62], Math.pow(t, 0.8)); for (let k = 0; k < 2; k++) col.push(c[0] / 255, c[1] / 255, c[2] / 255);
    if (i < seg) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  // normals point up-ish so blades shade like a lawn, not like paper
  const nr = geo.getAttribute("normal") as THREE.BufferAttribute; for (let i = 0; i < nr.count; i++) { nr.setXYZ(i, nr.getX(i) * 0.3, 0.9, nr.getZ(i) * 0.3); } nr.needsUpdate = true;
  const U: GrassU = { uTime: { value: 0 }, uActor: { value: new THREE.Vector3(99, 0, 99) }, uR: { value: 0.32 } };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = "uniform float uTime; uniform vec3 uActor; uniform float uR;\n" + sh.vertexShader.replace("#include <project_vertex>", `
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
        vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
      #else
        vec2 ip = vec2(0.0);
      #endif
      float hh = clamp(transformed.y, 0.0, 1.0); hh *= hh;
      float wv = sin(uTime * 1.6 + ip.x * 1.3 + ip.y * 0.9) * 0.6 + sin(uTime * 2.7 + ip.x * 3.1 - ip.y * 1.7) * 0.3;
      mvPosition.x += wv * 0.03 * hh; mvPosition.z += wv * 0.012 * hh;
      vec2 d = ip - uActor.xz; float dist = length(d); float push = 1.0 - smoothstep(0.0, uR, dist);
      mvPosition.xz += normalize(d + vec2(1e-4)) * push * 0.09 * hh; mvPosition.y -= push * 0.05 * hh;
      mvPosition = modelViewMatrix * mvPosition;
      gl_Position = projectionMatrix * mvPosition;`);
  };
  const [x0, z0, x1, z1] = area, cand = Math.round((x1 - x0) * (z1 - z0) * density), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const list: THREE.Matrix4[] = [], cols: THREE.Color[] = [];
  for (let i = 0; i < cand; i++) {
    const x = x0 + rnd(i, seed) * (x1 - x0), z = z0 + rnd(i, seed + 1) * (z1 - z0), k = keep(x, z); if (k <= 0 || rnd(i, seed + 2) > k) continue;
    const h = H * (0.55 + 0.9 * rnd(i, seed + 3)) * (0.6 + 0.4 * k);
    e.set((rnd(i, seed + 4) - 0.5) * 0.5, rnd(i, seed + 5) * Math.PI * 2, (rnd(i, seed + 6) - 0.5) * 0.5); q.setFromEuler(e);
    M.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1 + rnd(i, seed + 7), h, 1)); list.push(M.clone());
    const v = 0.8 + 0.35 * rnd(i, seed + 8), y = rnd(i, seed + 9); cols.push(new THREE.Color(v * (0.9 + 0.2 * y), v, v * (0.85 + 0.1 * (1 - y))));
  }
  const im = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); });
  im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; im.userData.noGround = true; parent.add(im);
  return { mesh: im, U, count: list.length };
};
