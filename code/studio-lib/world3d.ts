// Nami Studio · Cinematic World 2.0 · world3d.ts
// Reusable three.js world engine: toon materials + ink outlines, world registry with an identity per world,
// deterministic particles, animated movers, simple physics, depth layers (bg / fg) and world->screen projection.
// ES module (import it like w3d.ts). Episode w3d.ts files keep working; new worlds should be built here.
//
//   import { W, W_init, W_render, W_proj, W_world, ... } from "../../lib/world3d";
//   W_world("doorstep", { bg: "#1d2a52", fog: ["#22305c", 6, 18] }, (s, w) => { W.add(s, W.rbox(1,2,.1), W.toon("#fff"), [0,1,0]); w.tick = (t) => {...}; });
//   W_init(S); const cv = W_render("doorstep", cam, t, "bg");  const p = W_proj(cam, [0,1,0]);
//
// Rules (Studio-Bibel): every world has its own palette + light identity, cool sets, warm practical lights,
// Nami is NEVER rendered in 3D (2D on top, placed via W_proj). All motion is a pure function of t (frames render in any order).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

export type V3 = [number, number, number];
export type Cam = { pos: V3; look: V3; fov: number; roll?: number };
export type Layer = "all" | "bg" | "fg";

const INKC = new THREE.Color("#2a1d2c");
let R: THREE.WebGLRenderer | null = null;
let CV: HTMLCanvasElement;
const CAM = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.02, 80);

// ---------- deterministic random ----------
export const W_rnd = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- materials ----------
const GRAD = (() => {
  const d = new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const toon = (col: string, map?: THREE.Texture, emissive = 0) => {
  const m = new THREE.MeshToonMaterial({ color: new THREE.Color(col), gradientMap: GRAD, map: map ?? null });
  if (emissive) { m.emissive = new THREE.Color(col); m.emissiveIntensity = emissive; if (map) m.emissiveMap = map; }
  return m;
};
const flat = (col: string, map?: THREE.Texture, op = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(col), map: map ?? null, toneMapped: false, transparent: op < 1, opacity: op });
const hullMat = (w: number) => new THREE.ShaderMaterial({
  uniforms: { w: { value: w }, c: { value: INKC } }, side: THREE.BackSide,
  vertexShader: `uniform float w; void main(){ vec3 p = position + normal * w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,
  fragmentShader: `uniform vec3 c; void main(){ gl_FragColor = vec4(c,1.0); }`,
});
const HULL = hullMat(0.012), HULL_THIN = hullMat(0.006), HULL_MICRO = hullMat(0.0025);
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rep: [number, number] = [1, 1]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.minFilter = THREE.LinearMipmapLinearFilter; return t;
};
const softDot = (inner: string, outer: string) => canvasTex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, inner); r.addColorStop(0.4, outer); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
const GLOW_WARM = softDot("rgba(255,214,140,1)", "rgba(255,180,100,0.5)");
const GLOW_COOL = softDot("rgba(200,230,255,1)", "rgba(120,180,255,0.45)");
/** additive light halo sprite (lamp, window, screen) */
const glow = (parent: THREE.Object3D, pos: V3, size: number, op = 0.5, cool = false) => {
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: cool ? GLOW_COOL : GLOW_WARM, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: op, toneMapped: false }));
  m.position.set(...pos); m.scale.set(size, size, 1); parent.add(m); return m;
};

// ---------- geometry + placement ----------
type Opt = { ink?: number | false; shadow?: boolean; recv?: boolean; fg?: boolean };
/** add a mesh with ink outline. ink: undefined = normal, 1 = thin, 2 = micro (macro shots), false = none. fg = front layer */
const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, pos: V3, rot: V3 = [0, 0, 0], o: Opt = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot);
  m.castShadow = o.shadow ?? true; m.receiveShadow = o.recv ?? true; if (o.fg) m.userData.fg = true;
  parent.add(m);
  if (o.ink !== false) { const h = new THREE.Mesh(geo, o.ink === 1 ? HULL_THIN : o.ink === 2 ? HULL_MICRO : HULL); h.castShadow = false; h.receiveShadow = false; m.add(h); }
  return m;
};
const group = (parent: THREE.Object3D, pos: V3 = [0, 0, 0], fg = false) => { const g = new THREE.Group(); g.position.set(...pos); if (fg) g.userData.fg = true; parent.add(g); return g; };
const rbox = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const plane = (w: number, h: number) => new THREE.PlaneGeometry(w, h);
const cyl = (r0: number, r1: number, h: number, n = 32, open = false) => new THREE.CylinderGeometry(r0, r1, h, n, 1, open);
const sphere = (r: number, n = 24) => new THREE.SphereGeometry(r, n, Math.round(n * 0.66));
const torus = (r: number, t: number) => new THREE.TorusGeometry(r, t, 16, 48);

// ---------- light rigs (identity per world) ----------
/** cool key + warm practicals: the studio look in 3D. Returns the key light (casts shadows). */
const rigCoolWarm = (s: THREE.Scene, o: { sky?: string; ground?: string; hemi?: number; key?: string; keyI?: number; keyPos?: V3; area?: number } = {}) => {
  s.add(new THREE.HemisphereLight(o.sky ?? "#8ea6ff", o.ground ?? "#2d2640", o.hemi ?? 0.75));
  const k = new THREE.DirectionalLight(o.key ?? "#b9c8ff", o.keyI ?? 0.8); k.position.set(...(o.keyPos ?? [3, 6, 2])); k.castShadow = true;
  const a = o.area ?? 6; k.shadow.mapSize.set(2048, 2048); const sc = k.shadow.camera as THREE.OrthographicCamera;
  sc.left = -a; sc.right = a; sc.top = a; sc.bottom = -a; sc.near = 0.5; sc.far = 30; k.shadow.bias = -0.0006; k.shadow.normalBias = 0.02; k.shadow.radius = 4; s.add(k);
  return k;
};
const practical = (s: THREE.Object3D, pos: V3, col = "#ffbf75", I = 2.4, dist = 4.5, halo = 0.9) => {
  const pl = new THREE.PointLight(col, I, dist, 1.6); pl.position.set(...pos); s.add(pl); if (halo > 0) glow(s, pos, halo, 0.5); return pl;
};

// ---------- particles (deterministic, depth-sorted points with soft round sprites) ----------
export type PKind = "dust" | "snow" | "rain" | "spark" | "petal" | "bokeh";
type PSys = { pts: THREE.Points; kind: PKind; n: number; box: [V3, V3]; speed: number; seed: number; base: Float32Array };
const PDEF: Record<PKind, { col: string; size: number; op: number; add: boolean }> = {
  dust: { col: "#fff2d6", size: 0.012, op: 0.55, add: true }, snow: { col: "#ffffff", size: 0.03, op: 0.9, add: false },
  rain: { col: "#bcd6ff", size: 0.012, op: 0.6, add: true }, spark: { col: "#ffd27a", size: 0.02, op: 0.9, add: true },
  petal: { col: "#ff9fc3", size: 0.035, op: 0.95, add: false }, bokeh: { col: "#ffcf8a", size: 0.16, op: 0.35, add: true },
};
const particles = (parent: THREE.Object3D, kind: PKind, box: [V3, V3], n: number, o: { speed?: number; seed?: number; col?: string; size?: number; fg?: boolean } = {}) => {
  const d = PDEF[kind], base = new Float32Array(n * 3), pos = new Float32Array(n * 3), seed = o.seed ?? 1;
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) base[i * 3 + k] = box[0][k] + W_rnd(i + seed * 1000, k) * (box[1][k] - box[0][k]);
  pos.set(base);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: new THREE.Color(o.col ?? d.col), size: o.size ?? d.size, map: GLOW_DOT, transparent: true, opacity: d.op, depthWrite: false, sizeAttenuation: true, blending: d.add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; if (o.fg) pts.userData.fg = true; parent.add(pts);
  const ps: PSys = { pts, kind, n, box, speed: o.speed ?? 1, seed, base }; PSYS.push(ps); return ps;
};
const GLOW_DOT = softDot("rgba(255,255,255,1)", "rgba(255,255,255,0.6)");
const PSYS: PSys[] = [];
const wrap = (v: number, a: number, b: number) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));
const tickParticles = (t: number) => {
  for (const p of PSYS) {
    const a = p.pts.geometry.getAttribute("position") as THREE.BufferAttribute, arr = a.array as Float32Array, [lo, hi] = p.box;
    for (let i = 0; i < p.n; i++) {
      const r0 = W_rnd(i, 7 + p.seed), r1 = W_rnd(i, 9 + p.seed), sp = p.speed * (0.6 + 0.8 * r0);
      let dx = 0, dy = 0, dz = 0;
      if (p.kind === "dust" || p.kind === "bokeh") { dx = 0.05 * Math.sin(t * 0.4 * sp + r1 * 6.3); dy = 0.04 * Math.sin(t * 0.33 * sp + r0 * 6.3) + 0.01 * t * sp; dz = 0.04 * Math.cos(t * 0.27 * sp + r1 * 4); }
      else if (p.kind === "snow") { dy = -0.35 * sp * t; dx = 0.08 * Math.sin(t * 1.1 * sp + r1 * 6.3); dz = 0.05 * Math.cos(t * 0.9 + r0 * 6.3); }
      else if (p.kind === "rain") { dy = -6 * sp * t; dx = -0.6 * sp * t; }
      else if (p.kind === "spark") { dy = 0.5 * sp * t; dx = 0.15 * Math.sin(t * 3 * sp + r1 * 6.3); }
      else if (p.kind === "petal") { dy = -0.25 * sp * t; dx = 0.25 * Math.sin(t * 0.8 * sp + r1 * 6.3) + 0.1 * t; dz = 0.1 * Math.cos(t * 0.7 + r0 * 6); }
      arr[i * 3] = wrap(p.base[i * 3] + dx, lo[0], hi[0]); arr[i * 3 + 1] = wrap(p.base[i * 3 + 1] + dy, lo[1], hi[1]); arr[i * 3 + 2] = wrap(p.base[i * 3 + 2] + dz, lo[2], hi[2]);
    }
    a.needsUpdate = true;
  }
};

// ---------- physics (closed form, so any frame can be rendered alone) ----------
/** bouncing drop: height above floor at time t after release at t0 from h0 (m), restitution e (0..1). Returns [y, impact index, time since last impact] */
export const PHYS_bounce = (t: number, t0: number, h0: number, e = 0.55, g = 9.81): [number, number, number] => {
  let tt = t - t0; if (tt <= 0) return [h0, -1, 0];
  const tf = Math.sqrt((2 * h0) / g); if (tt < tf) return [h0 - 0.5 * g * tt * tt, -1, 0];
  tt -= tf; let v = e * Math.sqrt(2 * g * h0), k = 0;
  while (v > 0.05) { const tb = (2 * v) / g; if (tt < tb) return [v * tt - 0.5 * g * tt * tt, k, tt]; tt -= tb; v *= e; k++; }
  return [0, k, tt];
};
/** jump/hop ballistic from p0 to p1 with apex height h, u in 0..1 */
export const PHYS_arc = (p0: V3, p1: V3, h: number, u: number): V3 => [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u + 4 * h * u * (1 - u), p0[2] + (p1[2] - p0[2]) * u];
/** damped pendulum angle (rad) kicked at t0 with amplitude a0 */
export const PHYS_pendulum = (t: number, t0: number, a0: number, len = 0.6, damp = 0.6, rest = 0) => { const tt = Math.max(0, t - t0), w = Math.sqrt(9.81 / len); return rest + (t < t0 ? 0 : a0 * Math.exp(-damp * tt) * Math.sin(w * tt)); };
/** damped spring response to a step at t0 (0 -> 1 with overshoot) */
export const PHYS_spring = (t: number, t0: number, f = 3, z = 0.35) => { const tt = t - t0; if (tt <= 0) return 0; const w = 2 * Math.PI * f; return 1 - Math.exp(-z * w * tt) * Math.cos(w * Math.sqrt(1 - z * z) * tt); };

// ---------- world registry ----------
export type WorldId = { bg: string; fog?: [string, number, number]; note?: string; tone?: number };   // tone = exposure -> ACES filmic (realistic PBR worlds)
export type World = { name: string; scene: THREE.Scene; id: WorldId; tick?: (t: number) => void; obj: Record<string, THREE.Object3D> };
const WORLDS: Record<string, World> = {};
const BUILDERS: [string, WorldId, (s: THREE.Scene, w: World) => void][] = [];
/** declare a world; it is built on W_init (inside the WebGL context) */
export const W_world = (name: string, id: WorldId, build: (s: THREE.Scene, w: World) => void) => { BUILDERS.push([name, id, build]); };
export const W_get = (name: string) => WORLDS[name];

export const W_init = (S: number) => {
  if (R && CV.width === Math.round(1080 * S)) return;
  CV = document.createElement("canvas"); CV.width = Math.round(1080 * S); CV.height = Math.round(1920 * S);
  R = new THREE.WebGLRenderer({ canvas: CV, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(CV.width, CV.height, false);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
  for (const [name, id, build] of BUILDERS) {
    if (WORLDS[name]) continue;
    const s = new THREE.Scene(); s.background = new THREE.Color(id.bg); if (id.fog) s.fog = new THREE.Fog(id.fog[0], id.fog[1], id.fog[2]);
    const w: World = { name, scene: s, id, obj: {} }; build(s, w); WORLDS[name] = w;
  }
  // warm-up: compile all programs once per layer (first fg pass of a fresh page used to come out empty)
  const wc: Cam = { pos: [0, 1.3, 4], look: [0, 1, 0], fov: 50 };
  for (let i = 0; i < 2; i++) for (const k of Object.keys(WORLDS)) for (const l of ["fg", "bg", "all"] as Layer[]) W_render(k, wc, 0, l);
};
const applyCam = (c: Cam) => {
  CAM.fov = c.fov; CAM.position.set(...c.pos); CAM.up.set(Math.sin(c.roll ?? 0), Math.cos(c.roll ?? 0), 0); CAM.lookAt(...c.look); CAM.updateProjectionMatrix(); CAM.updateMatrixWorld();
};
// ---------- actors: 2D characters as image cards INSIDE the 3D scene (Master-Prompt 13.12.) ----------
// The card shows the unchanged 2D drawing (texture = canvas drawn by the 2D rig), faces the camera, stands at its
// foot point. So the world can hide it (grass, posts), fog/DOF reach it, and a second, invisible card turned to the
// key light throws her real silhouette as a shadow. The set is graded, the actor pass is NOT (identity lock).
export type ActorIn = { id: string; canvas: HTMLCanvasElement; foot: V3; w: number; h: number; anchor: [number, number]; light?: V3; shadow?: boolean; fog?: boolean };
type ActorObj = { card: THREE.Mesh; caster: THREE.Mesh; tex: THREE.CanvasTexture; cv: HTMLCanvasElement; cw: number; ch: number };
const ACTORS: Record<string, Record<string, ActorObj>> = {};
let ACTIVE: Record<string, ActorIn[]> = {};
const actorObj = (w: World, a: ActorIn) => {
  const pool = (ACTORS[w.name] ??= {}); let o = pool[a.id];
  if (o && o.cv === a.canvas && (o.cw !== a.canvas.width || o.ch !== a.canvas.height)) {
    // WebGL2 texture storage is immutable: a resized canvas must get a fresh texture, else stale pixels stay (ghost copies)
    o.tex.dispose(); const tex = o.tex.clone(); tex.needsUpdate = true; o.tex = tex;
    (o.card.material as THREE.MeshBasicMaterial).map = tex; (o.caster.material as THREE.MeshBasicMaterial).map = tex; (o.caster.customDepthMaterial as THREE.MeshDepthMaterial).map = tex;
    o.cw = a.canvas.width; o.ch = a.canvas.height;
  }
  if (!o || o.cv !== a.canvas) {
    if (o) { w.scene.remove(o.card); w.scene.remove(o.caster); o.tex.dispose(); }
    const tex = new THREE.CanvasTexture(a.canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.premultiplyAlpha = false;
    const geo = new THREE.PlaneGeometry(1, 1);
    const card = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: a.fog ?? true, side: THREE.DoubleSide }));
    card.castShadow = false; card.receiveShadow = false; card.userData.actor = "card"; card.renderOrder = 10;
    const caster = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, colorWrite: false, depthWrite: false, alphaTest: 0.5, side: THREE.DoubleSide }));
    caster.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
    caster.castShadow = true; caster.receiveShadow = false; caster.userData.actor = "caster"; caster.layers.set(1);   // only the shadow cameras see layer 1
    w.scene.traverse((l) => { const L = l as THREE.DirectionalLight; if (L.isLight && L.castShadow && L.shadow) L.shadow.camera.layers.enable(1); });
    w.scene.add(card); w.scene.add(caster); o = pool[a.id] = { card, caster, tex, cv: a.canvas, cw: a.canvas.width, ch: a.canvas.height };
  }
  return o;
};
/** set this frame's actors of a world (call before W_render). Card size w x h metres, anchor = foot point in the card (0..1 from top-left). */
export const W_actors = (name: string, list: ActorIn[]) => { ACTIVE[name] = list; };
const placeActors = (w: World) => {
  const live = new Set<string>();
  for (const a of ACTIVE[w.name] ?? []) {
    const o = actorObj(w, a); live.add(a.id); o.tex.needsUpdate = true;
    // local offset so the anchor sits at the mesh origin
    for (const m of [o.card, o.caster]) { m.scale.set(a.w, a.h, 1); m.position.set(...a.foot); }
    o.card.quaternion.copy(CAM.quaternion);
    const ax = (0.5 - a.anchor[0]) * a.w, ay = (a.anchor[1] - 0.5) * a.h;   // card centre relative to foot, in card space
    const v = new THREE.Vector3(ax, ay, 0).applyQuaternion(CAM.quaternion); o.card.position.add(v);
    const L = a.light ?? [3, 6, 2], ang = Math.atan2(L[0] - a.foot[0], L[2] - a.foot[2]);
    o.caster.rotation.set(0, ang, 0); o.caster.position.add(new THREE.Vector3(ax, ay, 0).applyEuler(o.caster.rotation));
    o.card.visible = true; o.caster.visible = a.shadow ?? true; o.card.userData.live = true; o.caster.userData.live = a.shadow ?? true;
  }
  for (const [id, o] of Object.entries(ACTORS[w.name] ?? {})) if (!live.has(id)) { o.card.visible = false; o.caster.visible = false; o.card.userData.live = false; o.caster.userData.live = false; }
};
const RAY = new THREE.Raycaster();
/** height of the walkable surface under (x, z): first solid mesh below y0 (no actors, outlines, particles, glows). Foot-lock for any terrain. */
export const W_groundY = (name: string, x: number, z: number, y0 = 3): number => {
  const w = WORLDS[name]; if (!w) return 0; w.scene.updateMatrixWorld(true);
  RAY.set(new THREE.Vector3(x, y0, z), new THREE.Vector3(0, -1, 0)); RAY.far = y0 + 2; RAY.camera = CAM;
  const hits = RAY.intersectObjects(w.scene.children, true).filter((h) => { const o = h.object as THREE.Mesh; return o.isMesh && !o.userData.actor && !(o.parent as any)?.isMesh && !(o.material as any)?.isShaderMaterial && (o.material as any)?.colorWrite !== false && !o.userData.noGround; });
  return hits.length ? hits[0].point.y : 0;
};
/** how much of light L reaches point p (0..1): rays from 5 points around p (radius r) towards L; leaves, trees, house block it.
 *  Used to light the 2D actor with the same light as the set (shade under a tree, sun again on the lawn). */
export const W_lightVis = (name: string, p: V3, L: V3, r = 0.12): number => {
  const w = WORLDS[name]; if (!w) return 1; w.scene.updateMatrixWorld(true); RAY.camera = CAM;
  const offs: [number, number, number][] = [[0, 0.25, 0], [r, 0.12, 0], [-r, 0.12, 0], [0, 0.12, r], [0, 0.38, -r]];
  let lit = 0;
  for (const o of offs) {
    const a = new THREE.Vector3(p[0] + o[0], p[1] + o[1], p[2] + o[2]), d = new THREE.Vector3(...L).sub(a), far = d.length(); d.normalize();
    RAY.set(a, d); RAY.far = far;
    const hit = RAY.intersectObjects(w.scene.children, true).some((h) => { const m = h.object as THREE.Mesh; const mat = m.material as any;
      return (m.isMesh || (m as any).isInstancedMesh) && !m.userData.actor && !m.userData.sky && !m.userData.noShade && !(m.parent as any)?.isMesh && !mat?.isShaderMaterial && mat?.colorWrite !== false && mat?.side !== THREE.BackSide && m.castShadow; });
    if (!hit) lit++;
  }
  return lit / offs.length;
};
const DEPTH_ONLY = new THREE.MeshBasicMaterial({ colorWrite: false });
/** actor pass: only the actor cards, hidden where the world is in front of them, on transparent (ungraded) */
export const W_renderActors = (name: string, c: Cam, t: number): HTMLCanvasElement => {
  const w = WORLDS[name]; w.tick?.(t); applyCam(c); placeActors(w);
  const bg = w.scene.background, fog = w.scene.fog; w.scene.background = null; R!.setClearColor(0x000000, 0);
  const vis = new Map<THREE.Object3D, boolean>();
  w.scene.traverse((o) => { vis.set(o, o.visible); if (o.userData.actor === "caster" || (o as any).isPoints || (o as any).isSprite || ((o as THREE.Mesh).isMesh && !o.userData.actor && ((o as THREE.Mesh).material as any)?.depthWrite === false)) o.visible = false; if (o.userData.actor === "card") o.visible = false; });
  w.scene.overrideMaterial = DEPTH_ONLY; const sm = R!.shadowMap.enabled; R!.shadowMap.enabled = false;
  R!.render(w.scene, CAM);                                   // 1) depth of the world only
  w.scene.overrideMaterial = null;
  w.scene.traverse((o) => { if ((o as THREE.Mesh).isMesh || (o as any).isPoints || (o as any).isSprite) o.visible = o.userData.actor === "card" ? !!o.userData.live : false; });
  R!.autoClear = false; R!.render(w.scene, CAM); R!.autoClear = true;   // 2) cards, depth-tested against the world
  w.scene.traverse((o) => { if (vis.has(o)) o.visible = vis.get(o)!; });
  R!.shadowMap.enabled = sm; w.scene.background = bg; w.scene.fog = fog; void fog;
  return CV;
};
// ---------- post: depth of field + bloom (three.js examples, MIT, already installed: no new dependency) ----------
export type Post = { dof?: { focus: number; aperture: number; maxblur: number }; bloom?: { strength: number; radius: number; threshold: number } };
const POST: Record<string, Post | null> = {};
let COMP: { c: EffectComposer; rp: RenderPass; bk: BokehPass; bl: UnrealBloomPass; w: number } | null = null;
/** set this frame's post for a world (null = off). focus in metres from the camera. */
export const W_post = (name: string, p: Post | null) => { POST[name] = p; };
const renderPost = (w: World, p: Post) => {
  if (!COMP || COMP.w !== CV.width) {
    const c = new EffectComposer(R!); c.setPixelRatio(1); c.setSize(CV.width, CV.height);
    const rp = new RenderPass(w.scene, CAM), bk = new BokehPass(w.scene, CAM, { focus: 3, aperture: 0.002, maxblur: 0.01 }), bl = new UnrealBloomPass(new THREE.Vector2(CV.width, CV.height), 0.3, 0.4, 0.9);
    c.addPass(rp); c.addPass(bk); c.addPass(bl); c.addPass(new OutputPass()); COMP = { c, rp, bk, bl, w: CV.width };
  }
  COMP.rp.scene = w.scene; (COMP.bk as any).scene = w.scene;
  COMP.bk.enabled = !!p.dof; if (p.dof) { const u = (COMP.bk as any).uniforms; u.focus.value = p.dof.focus; u.aperture.value = p.dof.aperture; u.maxblur.value = p.dof.maxblur; }
  COMP.bl.enabled = !!p.bloom; if (p.bloom) { COMP.bl.strength = p.bloom.strength; COMP.bl.radius = p.bloom.radius; COMP.bl.threshold = p.bloom.threshold; }
  COMP.c.render();
};
/** near layer: only what lies between the camera and dist (m), on transparent -> drawn OVER the actor (blurred foreground occluders) */
export const W_renderNear = (name: string, c: Cam, t: number, dist: number): HTMLCanvasElement => {
  const w = WORLDS[name]; w.tick?.(t); applyCam(c); placeActors(w);
  const far = CAM.far; CAM.far = Math.max(0.05, dist); CAM.updateProjectionMatrix();
  w.scene.traverse((o) => { if (o.userData.actor) o.visible = false; });
  const bg = w.scene.background; w.scene.background = null; R!.setClearColor(0x000000, 0);
  if (w.id.tone) { R!.toneMapping = THREE.ACESFilmicToneMapping; R!.toneMappingExposure = w.id.tone; } else R!.toneMapping = THREE.NoToneMapping;
  R!.render(w.scene, CAM); w.scene.background = bg; CAM.far = far; CAM.updateProjectionMatrix();
  return CV;
};
const isFg = (o: THREE.Object3D) => { for (let p: THREE.Object3D | null = o; p; p = p.parent) if (p.userData.fg) return true; return false; };
/** render a world at time t. layer "bg" hides fg-flagged objects, "fg" shows only them on transparent */
export const W_render = (name: string, c: Cam, t: number, layer: Layer = "all"): HTMLCanvasElement => {
  const w = WORLDS[name]; if (!w) throw new Error("world " + name + " missing");
  w.tick?.(t); tickParticles(t); applyCam(c); placeActors(w);
  if (w.id.tone) { R!.toneMapping = THREE.ACESFilmicToneMapping; R!.toneMappingExposure = w.id.tone; } else R!.toneMapping = THREE.NoToneMapping;
  w.scene.traverse((o) => { if (((o as THREE.Mesh).isMesh || (o as any).isSprite || (o as any).isPoints) && !(o.parent as any)?.isMesh) { const fg = isFg(o); o.visible = layer === "all" ? true : layer === "fg" ? fg : !fg; } });
  w.scene.traverse((o) => { if (o.userData.actor === "card") o.visible = false; if (o.userData.actor === "caster") o.visible = !!o.userData.live && layer !== "fg"; });
  const bg = w.scene.background, fog = w.scene.fog;
  if (layer === "fg") { w.scene.background = null; w.scene.fog = null; R!.setClearColor(0x000000, 0); }
  const pp = POST[name];
  if (pp && layer === "all") renderPost(w, pp); else R!.render(w.scene, CAM);
  if (layer === "fg") { w.scene.background = bg; w.scene.fog = fog; }
  return CV;
};
/** world point -> design-space screen point (1080x1920) + pixels per metre at that depth */
export const W_proj = (c: Cam, p: V3) => {
  applyCam(c);
  const v = new THREE.Vector3(...p).project(CAM), d = -new THREE.Vector3(...p).applyMatrix4(CAM.matrixWorldInverse).z;
  return { x: (v.x + 1) * 540, y: (1 - v.y) * 960, ppm: 960 / (d * Math.tan((c.fov * Math.PI) / 360)), d };
};

/** building blocks for world builders */
export const W = { THREE, toon, flat, glow, canvasTex, add, group, rbox, plane, cyl, sphere, torus, rigCoolWarm, practical, particles, HULL, HULL_THIN, HULL_MICRO };
