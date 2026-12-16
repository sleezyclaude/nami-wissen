// Nami Studio · nature.ts (ES module, 13.12.2026) · glaubwuerdige Natur fuer 3D-Welten, alles prozedural (keine Downloads).
// Baeume mit echten Aesten + Laub aus Blatt-Karten (Licht faellt durch, Schatten mit Luecken), Bueche, Blumen,
// Wolkenhimmel, ferne Baumreihen (Luftperspektive ueber den Nebel). Statt Low-Poly-Klumpen.
import * as THREE from "three";
import { fbm } from "./materials";

const rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return x - Math.floor(x); };
const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
};

/** a cluster of ~14 leaves on transparent: one card reads as a sprig */
let LEAF: THREE.CanvasTexture | null = null;
export const leafTex = () => LEAF ??= tex(256, 256, (g) => {
  for (let i = 0; i < 16; i++) {
    const a = rnd(i, 1) * Math.PI * 2, r = 30 + rnd(i, 2) * 80, x = 128 + Math.cos(a) * r * 0.9, y = 128 + Math.sin(a) * r * 0.9, L = 34 + rnd(i, 3) * 22;
    g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2 + (rnd(i, 4) - 0.5));
    const l = 150 + rnd(i, 5) * 80 | 0; g.fillStyle = `rgb(${l * 0.82 | 0},${l | 0},${l * 0.62 | 0})`;
    g.beginPath(); g.moveTo(0, -L); g.quadraticCurveTo(L * 0.55, -L * 0.2, 0, L * 0.6); g.quadraticCurveTo(-L * 0.55, -L * 0.2, 0, -L); g.fill();
    g.strokeStyle = "rgba(60,80,40,0.35)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -L * 0.9); g.lineTo(0, L * 0.5); g.stroke(); g.restore();
  }
});
const leafMat = (col: string) => {
  const m = new THREE.MeshStandardMaterial({ map: leafTex(), color: new THREE.Color(col), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 });
  // translucency feel: leaves facing away from the sun still get some light (wrap lighting via emissive tint)
  m.emissive = new THREE.Color(col).multiplyScalar(0.08); return m;
};
const leafDepth = () => new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex(), alphaTest: 0.45, side: THREE.DoubleSide });

/** leaf cloud: n cards scattered in an ellipsoid around c, normals pushed outward (round, lit crown instead of flat cards) */
export const foliage = (parent: THREE.Object3D, c: THREE.Vector3, rad: [number, number, number], n: number, size: number, col: string, seed = 1) => {
  const geo = new THREE.PlaneGeometry(1, 1), m = new THREE.InstancedMesh(geo, leafMat(col), n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), cc = new THREE.Color();
  for (let i = 0; i < n; i++) {
    let x = 0, y = 0, z = 0; for (let j = 0; j < 12; j++) { x = rnd(i * 13 + j, seed) * 2 - 1; y = rnd(i * 13 + j, seed + 1) * 2 - 1; z = rnd(i * 13 + j, seed + 2) * 2 - 1; if (x * x + y * y + z * z <= 1) break; }
    const sh = 0.55 + 0.45 * Math.pow(rnd(i, seed + 9), 0.5); x *= sh; y *= sh; z *= sh;   // denser toward the outside (crown surface)
    const p = new THREE.Vector3(c.x + x * rad[0], c.y + y * rad[1], c.z + z * rad[2]);
    e.set(rnd(i, seed + 3) * Math.PI, rnd(i, seed + 4) * Math.PI * 2, rnd(i, seed + 5) * Math.PI); q.setFromEuler(e);
    const s = size * (0.75 + 0.5 * rnd(i, seed + 6)); M.compose(p, q, new THREE.Vector3(s, s, s)); m.setMatrixAt(i, M);
    const shade = 0.72 + 0.28 * Math.max(0, y) + 0.12 * rnd(i, seed + 7); cc.set(1, 1, 1).multiplyScalar(shade); cc.offsetHSL((rnd(i, seed + 8) - 0.5) * 0.04, 0, 0); m.setColorAt(i, cc);
  }
  m.castShadow = true; m.receiveShadow = true; m.customDepthMaterial = leafDepth(); m.userData.noGround = true; parent.add(m); return m;
};

/** branch segment between two points as a tapered cylinder */
const limb = (parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, mat: THREE.Material) => {
  const d = b.clone().sub(a), L = d.length(), g = new THREE.CylinderGeometry(r1, r0, L, 9, 1), m = new THREE.Mesh(g, mat);
  m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  m.castShadow = true; m.receiveShadow = true; m.userData.noGround = true; parent.add(m); return m;
};

/** tree: trunk that forks 2-3 times, leaf clouds at the branch ends. h = height (m), crown = crown radius */
export const tree = (parent: THREE.Object3D, x: number, z: number, h: number, crown: number, o: { bark: THREE.Material; col?: string; seed?: number; leaves?: number }) => {
  const seed = o.seed ?? 1, col = o.col ?? "#6f9a4a", tips: [THREE.Vector3, number][] = [];
  const grow = (a: THREE.Vector3, dir: THREE.Vector3, L: number, r: number, depth: number, k: number) => {
    const b = a.clone().add(dir.clone().multiplyScalar(L)); limb(parent, a, b, r, r * 0.68, o.bark);
    if (depth === 0) { tips.push([b, r]); return; }
    const nb = depth === 3 ? 2 : 2 + (rnd(k, seed) > 0.5 ? 1 : 0);
    for (let i = 0; i < nb; i++) {
      const az = (i / nb) * Math.PI * 2 + rnd(k * 7 + i, seed) * 1.6, tilt = 0.45 + rnd(k * 5 + i, seed + 1) * 0.35;
      const nd = dir.clone().multiplyScalar(Math.cos(tilt)).add(new THREE.Vector3(Math.cos(az), 0, Math.sin(az)).multiplyScalar(Math.sin(tilt))).normalize(); nd.y = Math.max(0.25, nd.y); nd.normalize();
      grow(b, nd, L * (0.62 + 0.15 * rnd(k * 3 + i, seed + 2)), r * 0.68, depth - 1, k * 4 + i + 1);
    }
  };
  grow(new THREE.Vector3(x, -0.05, z), new THREE.Vector3(0.04 * (rnd(seed) - 0.5), 1, 0.04 * (rnd(seed, 2) - 0.5)).normalize(), h * 0.42, 0.07 * h, 3, 1);
  const per = Math.round((o.leaves ?? 900) / tips.length);
  tips.forEach(([p, ], i) => foliage(parent, p.clone().add(new THREE.Vector3(0, crown * 0.15, 0)), [crown * 0.55, crown * 0.42, crown * 0.55], per, 0.42 * crown / 1.4, col, seed * 31 + i * 7));
  // one big inner cloud so the crown has no holes to the sky in the middle
  foliage(parent, new THREE.Vector3(x, h * 0.78, z), [crown * 0.8, crown * 0.5, crown * 0.8], Math.round(per * 1.2), 0.5 * crown / 1.4, LKmix(col, "#2f4a26", 0.35), seed * 13 + 3);
};
const LKmix = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString();

/** bush: a few dense leaf clouds on the ground */
export const bush = (parent: THREE.Object3D, x: number, z: number, r: number, col: string, seed = 1) => {
  for (let k = 0; k < 3; k++) foliage(parent, new THREE.Vector3(x + (rnd(k, seed) - 0.5) * r * 0.8, r * (0.5 + 0.15 * k), z + (rnd(k, seed + 1) - 0.5) * r * 0.8), [r * 0.75, r * 0.55, r * 0.75], Math.round(220 * r), 0.28 * Math.max(0.6, r), col, seed * 17 + k);
};

/** flower head texture: 5 petals + centre */
const flowerTex = (petal: string, mid: string) => tex(128, 128, (g) => {
  g.translate(64, 64); for (let i = 0; i < 5; i++) { g.rotate((Math.PI * 2) / 5); g.fillStyle = petal; g.beginPath(); g.ellipse(0, -30, 17, 30, 0, 0, Math.PI * 2); g.fill(); g.strokeStyle = "rgba(0,0,0,0.12)"; g.lineWidth = 2; g.stroke(); }
  g.fillStyle = mid; g.beginPath(); g.arc(0, 0, 14, 0, Math.PI * 2); g.fill();
});
/** flowers scattered along a curve: instanced stems + heads facing up-ish */
export const flowers = (parent: THREE.Object3D, pts: [number, number][], o: { petal: string; mid?: string; h?: number; size?: number; seed?: number }) => {
  const n = pts.length, H = o.h ?? 0.2, S = o.size ?? 0.05, seed = o.seed ?? 1;
  const stem = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0025, 0.0035, 1, 4), new THREE.MeshStandardMaterial({ color: "#4f7a35", roughness: 0.9 }), n);
  const head = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: flowerTex(o.petal, o.mid ?? "#ffcc33"), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6 }), n);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion();
  pts.forEach(([x, z], i) => {
    const h = H * (0.7 + 0.6 * rnd(i, seed)), lean = (rnd(i, seed + 1) - 0.5) * 0.3;
    q.setFromEuler(new THREE.Euler(lean, 0, 0)); M.compose(new THREE.Vector3(x, h / 2, z), q, new THREE.Vector3(1, h, 1)); stem.setMatrixAt(i, M);
    q.setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.5 + (rnd(i, seed + 2) - 0.5) * 0.6, rnd(i, seed + 3) * 6.28, 0, "YXZ")); const s = S * (0.8 + 0.4 * rnd(i, seed + 4));
    M.compose(new THREE.Vector3(x, h, z + lean * h * 0.5), q, new THREE.Vector3(s, s, s)); head.setMatrixAt(i, M);
  });
  for (const m of [stem, head]) { m.castShadow = true; m.receiveShadow = true; m.userData.noGround = true; parent.add(m); }
};

/** sky dome texture: golden-hour gradient + soft lit cumulus band (u = around, v = up) */
export const skyTex = (sunU: number) => tex(2048, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  gr.addColorStop(0, "#27427f"); gr.addColorStop(0.3, "#4f73b8"); gr.addColorStop(0.44, "#93a9d6"); gr.addColorStop(0.49, "#e9b9a8"); gr.addColorStop(0.505, "#ffcf98"); gr.addColorStop(0.52, "#f4c08f"); gr.addColorStop(1, "#c9a184");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  const sx = sunU * 2048; const sg = g.createRadialGradient(sx, 500, 0, sx, 500, 420); sg.addColorStop(0, "rgba(255,236,190,0.95)"); sg.addColorStop(0.15, "rgba(255,206,140,0.55)"); sg.addColorStop(1, "rgba(255,190,130,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 2048, 1024);
  // clouds: many soft blobs in bands, warm-lit underside toward the sun
  for (let i = 0; i < 260; i++) {
    const cx = rnd(i, 11) * 2048, band = rnd(i, 12) < 0.6 ? 0.36 : 0.22, cy = 1024 * (band + (rnd(i, 13) - 0.5) * 0.08), w = 60 + rnd(i, 14) * 170, h = w * (0.28 + rnd(i, 15) * 0.2);
    const du = Math.min(Math.abs(cx - sx), 2048 - Math.abs(cx - sx)) / 1024, warm = Math.max(0, 1 - du * 1.6);
    const cg = g.createRadialGradient(cx, cy, 0, cx, cy, w); const top = `rgba(${235 + 20 * warm | 0},${228 - 10 * warm | 0},${236 - 60 * warm | 0},`;
    cg.addColorStop(0, top + (0.32 + 0.2 * warm) + ")"); cg.addColorStop(0.6, top + "0.14)"); cg.addColorStop(1, top + "0)");
    g.save(); g.translate(cx, cy); g.scale(1, h / w); g.translate(-cx, -cy); g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, w, 0, Math.PI * 2); g.fill(); g.restore();
  }
});

/** distant tree line: billboard silhouettes on a ring (fog gives the atmospheric perspective) */
export const treeLine = (parent: THREE.Object3D, center: THREE.Vector3, r0: number, r1: number, n: number, col: string, from: number, to: number, seed = 1) => {
  const t = tex(256, 256, (g) => { g.fillStyle = "#fff"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(128 + (rnd(i, 21) - 0.5) * 120, 110 + (rnd(i, 22) - 0.5) * 80, 40 + rnd(i, 23) * 45, 0, Math.PI * 2); g.fill(); } g.fillRect(118, 150, 20, 106); });
  const m = new THREE.MeshStandardMaterial({ map: t, color: col, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 });
  for (let i = 0; i < n; i++) {
    const a = from + (to - from) * (i + rnd(i, seed) * 0.6) / n, r = r0 + (r1 - r0) * rnd(i, seed + 1), s = 4 + rnd(i, seed + 2) * 5;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s), m); p.position.set(center.x + Math.sin(a) * r, s * 0.45 - 0.3, center.z + Math.cos(a) * r); p.lookAt(center.x, s * 0.45, center.z);
    p.userData.noGround = true; parent.add(p);
  }
};
export { fbm };
