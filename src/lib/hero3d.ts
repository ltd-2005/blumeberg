import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { gsap, env, pointer, clamp } from './core';
import type { Img } from '../data';

export type HeroCard = { id: string; name: string; kind: string; sub: string; img: Img; land?: boolean };
export type HeroApi = {
  intro(): void; setProgress(p: number): void; setFilter(k: string): void; setZeroG(v: boolean): void;
  shutter(): void; destroy(): void; ok: boolean;
};

/* ---------- textures from placeholder tints ---------- */
function cardTexture(c: HeroCard, w: number, h: number) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d')!;
  const [a, b] = c.img.tint;
  const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, a); lg.addColorStop(.62, mix(a, b, .62)); lg.addColorStop(1, b);
  g.fillStyle = lg; g.fillRect(0, 0, w, h);
  const rg = g.createRadialGradient(w * .7, h * 1.05, 0, w * .7, h * 1.05, h * .9); rg.addColorStop(0, b); rg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rg; g.fillRect(0, 0, w, h);
  const hl = g.createRadialGradient(w * .3, h * .22, 0, w * .3, h * .22, w * .7); hl.addColorStop(0, 'rgba(255,255,255,.5)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = hl; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1.5;
  for (let x = -h; x < w; x += 26) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + h * .47, 0); g.stroke(); }
  // a soft lens-shaped silhouette so cards read as camera photos
  g.fillStyle = 'rgba(15,17,19,.22)'; g.beginPath(); g.ellipse(w * .5, h * .56, w * .3, w * .3, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3; g.beginPath(); g.ellipse(w * .5, h * .56, w * .2, w * .2, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.92)'; g.font = `600 ${Math.round(w * .085)}px "Anybody Variable", sans-serif`; g.textBaseline = 'top';
  g.fillText(c.name, w * .07, w * .07);
  g.font = `500 ${Math.round(w * .042)}px "Geist Variable", sans-serif`; g.fillStyle = 'rgba(255,255,255,.75)';
  g.fillText(c.sub, w * .07, w * .07 + w * .1);
  g.font = `400 ${Math.round(w * .034)}px "Geist Variable", sans-serif`; g.fillStyle = 'rgba(255,255,255,.66)';
  wrap(g, c.img.label, w * .07, h - w * .16, w * .86, w * .045);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function wrap(g: CanvasRenderingContext2D, s: string, x: number, y: number, mw: number, lh: number) {
  const words = s.split(' '); let line = ''; const lines: string[] = [];
  words.forEach((w) => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > mw) { lines.push(line); line = w; } else line = t; }); lines.push(line);
  lines.slice(-2).forEach((l, i, arr) => g.fillText(l, x, y - (arr.length - 1 - i) * lh));
}
function mix(a: string, b: string, t: number) { const ca = new THREE.Color(a), cb = new THREE.Color(b); return '#' + ca.lerp(cb, t).getHexString(); }

/* ---------- shaders ---------- */
const cardVert = /* glsl */`
uniform float uBend; uniform float uTime; uniform float uFlutter;
varying vec2 vUv;
void main(){
  vUv = uv; vec3 p = position;
  p.z -= uBend * p.x * p.x;
  p.z += sin(p.y * 4. + uTime * 3.) * .03 * uFlutter;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  mv.z -= mv.x * mv.x * .012; // the world curves away at the sides
  gl_Position = projectionMatrix * mv;
}`;
const cardFrag = /* glsl */`
uniform sampler2D map; uniform float uBlur; uniform float uAlpha; uniform float uGlitch; uniform float uTime; uniform float uHover; uniform vec2 uAspect;
varying vec2 vUv;
float hash(float n){ return fract(sin(n) * 43758.5453); }
vec4 tap(vec2 uv){ return texture2D(map, clamp(uv, 0., 1.)); }
void main(){
  vec2 uv = vUv;
  if (uGlitch > .001) {
    float rows = 22.; float row = floor(uv.y * rows);
    uv.x += (hash(row + floor(uTime * 24.)) - .5) * .12 * uGlitch;
    float px = mix(1., 14., uGlitch * uGlitch);
    vec2 grid = vec2(120., 150.) / px; uv = (floor(uv * grid) + .5) / grid;
  }
  vec4 c;
  if (uBlur > .01) {
    float r = uBlur * .03; c = tap(uv) * .2;
    for (int i = 0; i < 8; i++) { float a = float(i) * .785398; c += tap(uv + vec2(cos(a), sin(a) * uAspect.x) * r) * .1; }
  } else c = tap(uv);
  if (uGlitch > .001) { c.r = mix(c.r, tap(uv + vec2(.008 * uGlitch, 0.)).r, .5); c.b = mix(c.b, tap(uv - vec2(.008 * uGlitch, 0.)).b, .5); }
  c.rgb += uHover * .05;
  vec2 q = abs(vUv - .5) * 2.; vec2 k = vec2(1. - .05 / uAspect.x, 1. - .05);
  vec2 d = max(q - k, 0.) / vec2(.05 / uAspect.x, .05); float m = 1. - step(1., length(d));
  if (m < .5) discard;
  if (!gl_FrontFacing) c.rgb *= .45;
  gl_FragColor = vec4(c.rgb, uAlpha);
  #include <colorspace_fragment>
}`;
const postVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const postFrag = /* glsl */`
uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uK; uniform float uCA; uniform float uSmear; uniform float uFlash; uniform int uTaps;
varying vec2 vUv;
void main(){
  vec2 d = vUv - .5; vec2 da = d * vec2(uRes.x / uRes.y, 1.); float r2 = dot(da, da);
  vec2 uv = .5 + d * (1. + uK * r2);
  float edge = max(abs(d.x), abs(d.y)) * 2.;
  float e = smoothstep(.66, 1., edge); e *= e;
  vec4 acc = vec4(0.); float wsum = 0.;
  for (int i = 0; i < 7; i++) {
    if (i >= uTaps) break;
    float t = float(i) / 6.; vec2 o = d * uSmear * e * t; float w = 1. - t * .6;
    vec2 s = uv - o;
    acc.r += texture2D(tDiffuse, .5 + (s - .5) * (1. + uCA * e)).r * w;
    vec4 gA = texture2D(tDiffuse, s);
    acc.g += gA.g * w; acc.a += gA.a * w;
    acc.b += texture2D(tDiffuse, .5 + (s - .5) * (1. - uCA * e)).b * w;
    wsum += w;
  }
  acc /= wsum;
  acc.rgb += uFlash; acc.a = max(acc.a, uFlash);
  gl_FragColor = acc;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/* ---------- dither break-up: ordered-dither discard around the cursor, patched into any material ---------- */
const DITHER_DECL = /* glsl */`
uniform float uDis; uniform vec2 uDMouse; uniform float uDPx; uniform float uDT; uniform float uDRad; uniform vec3 uDTint;
float dHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float Bayer2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
#define Bayer4(a) (Bayer2(.5 * (a)) * .25 + Bayer2(a))
#define Bayer8(a) (Bayer4(.5 * (a)) * .25 + Bayer2(a))
`;
const DITHER_MAIN = /* glsl */`
  float dAmt = 0.; float dTh = 1.;
  if (uDis > .001) {
    float tt = floor(uDT * 20.);
    float row = floor(gl_FragCoord.y / (uDPx * 3.));
    float shift = (dHash(vec2(row, tt)) - .5) * 18. * uDis * uDis;
    vec2 cell = floor((gl_FragCoord.xy + vec2(shift * uDPx, 0.)) / uDPx);
    float fall = smoothstep(1., 0., distance(gl_FragCoord.xy, uDMouse) / uDRad);
    dAmt = uDis * mix(.18, 1.2, fall) + (dHash(vec2(row * 1.7, tt + 3.)) - .5) * .45 * uDis;
    dTh = Bayer8(cell) * .82 + dHash(cell + tt) * .18;
    if (dTh < dAmt) discard;
  }
`;
const DITHER_TINT = /* glsl */`
  if (uDis > .001 && dTh < dAmt + .1) gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(uDTint, vec3(1.), step(.5, dHash(gl_FragCoord.xy + uDT))), .9);
`;
function ditherize(root: THREE.Object3D, U: Record<string, { value: any }>) {
  root.traverse((o: any) => {
    if (!o.isMesh) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: THREE.Material) => {
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, U);
        sh.fragmentShader = sh.fragmentShader.replace('void main() {', DITHER_DECL + 'void main() {' + DITHER_MAIN).replace('#include <dithering_fragment>', '#include <dithering_fragment>' + DITHER_TINT);
      };
      m.needsUpdate = true;
    });
  });
}

/* ---------- stand-in camera, replaced by a .glb when one is supplied ---------- */
function buildCamera(accent: THREE.Color) {
  const g = new THREE.Group();
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xd9dcdf, metalness: 1, roughness: .22, clearcoat: .4 });
  const satin = new THREE.MeshPhysicalMaterial({ color: 0xb9bdc1, metalness: 1, roughness: .42 });
  const leather = new THREE.MeshPhysicalMaterial({ color: 0x1b1c1e, metalness: 0, roughness: .82, sheen: .6, sheenRoughness: .8, sheenColor: new THREE.Color(0x40444a) });
  const black = new THREE.MeshPhysicalMaterial({ color: 0x0f1012, metalness: .5, roughness: .35, clearcoat: .6 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x05080c, metalness: 0, roughness: .03, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, envMapIntensity: 2.2 });
  const red = new THREE.MeshPhysicalMaterial({ color: accent, metalness: .2, roughness: .35 });

  const top = new THREE.Mesh(new RoundedBoxGeometry(3.3, .62, 1.14, 5, .2), chrome); top.position.y = .74; g.add(top);
  const body = new THREE.Mesh(new RoundedBoxGeometry(3.26, 1.36, 1.1, 5, .22), leather); body.position.y = -.24; g.add(body);
  const base = new THREE.Mesh(new RoundedBoxGeometry(3.3, .16, 1.14, 4, .07), chrome); base.position.y = -.94; g.add(base);
  // viewfinder and rangefinder windows
  const win = (x: number, w: number, h: number, mat = glass) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, .08, 3, .04), mat); m.position.set(x, .76, .56); g.add(m); };
  win(-1.15, .5, .32); win(1.02, .52, .3); win(-.15, .22, .22, satin);
  // lens
  const lens = new THREE.Group(); lens.position.set(.05, -.18, .55); g.add(lens);
  const cyl = (r: number, len: number, z: number, mat: THREE.Material, seg = 64) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg, 1), mat); m.rotation.x = Math.PI / 2; m.position.z = z + len / 2; lens.add(m); return m; };
  cyl(.72, .1, 0, chrome); cyl(.62, .26, .1, black); cyl(.66, .2, .36, satin);
  for (let i = 0; i < 16; i++) { const k = new THREE.Mesh(new THREE.BoxGeometry(.05, .06, .18), chrome); const a = (i / 16) * Math.PI * 2; k.position.set(Math.cos(a) * .67, Math.sin(a) * .67, .46); k.rotation.z = a; lens.add(k); }
  cyl(.6, .3, .56, black); cyl(.63, .06, .86, chrome);
  const disc = (r: number, z: number, mat: THREE.Material) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), mat); m.position.z = z; lens.add(m); return m; };
  disc(.6, .9, black); disc(.5, .905, glass);
  const inner = disc(.22, .91, new THREE.MeshPhysicalMaterial({ color: 0x020304, roughness: .1, clearcoat: 1, iridescence: .6 }));
  const hl = disc(.07, .915, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 })); hl.position.set(-.18, .2, .915); void inner;
  const ringR = new THREE.Mesh(new THREE.TorusGeometry(.56, .012, 8, 64), red); ringR.position.z = .93; lens.add(ringR);
  // top controls
  const knob = (x: number, r: number, h: number, mat = chrome, y = 1.05) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), mat); m.position.set(x, y + h / 2, 0); g.add(m); return m; };
  knob(1.05, .34, .16, chrome); knob(1.05, .3, .04, satin, 1.21); const btn = knob(.55, .12, .14, chrome); knob(.55, .06, .04, red, 1.19);
  knob(-1.1, .3, .22, chrome); knob(-1.1, .14, .12, satin, 1.27);
  const shoe = new THREE.Mesh(new RoundedBoxGeometry(.7, .06, .5, 2, .02), satin); shoe.position.set(-.15, 1.08, 0); g.add(shoe);
  // strap lugs
  [-1.68, 1.68].forEach((x) => { const t = new THREE.Mesh(new THREE.TorusGeometry(.08, .025, 8, 24), chrome); t.position.set(x, .55, 0); t.rotation.y = Math.PI / 2; g.add(t); });
  g.userData = { lens, btn };
  return g;
}

/* ---------- main ---------- */
export function createHero(canvas: HTMLCanvasElement, cards: HeroCard[], opts: { model?: string; onOpen(c: HeroCard, rect: DOMRect): void; onHover(c: HeroCard | null): void; onModel?(): void; accent: string }): HeroApi {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' }); }
  catch { document.documentElement.classList.add('no-webgl'); return { ok: false, intro() {}, setProgress() {}, setFilter() {}, setZeroG() {}, shutter() {}, destroy() {} }; }
  const dprCap = env.lowPower ? 1.25 : 1.75;
  renderer.setClearColor(0x000000, 0); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 100); cam.position.set(0, 0, 17);
  const pmrem = new THREE.PMREMGenerator(renderer); const envTex = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environment = envTex;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(opts.accent), 3); rim.position.set(-6, -2, -4); scene.add(rim);

  // centrepiece
  const rig = new THREE.Group(); scene.add(rig);
  const DU = { uDis: { value: 0 }, uDMouse: { value: new THREE.Vector2(-9999, -9999) }, uDPx: { value: 5 }, uDT: { value: 0 }, uDRad: { value: 300 }, uDTint: { value: new THREE.Color(opts.accent) } };
  let model: THREE.Object3D = buildCamera(new THREE.Color(opts.accent)); ditherize(model, DU); rig.add(model);
  if (opts.model) {
    new GLTFLoader().load(opts.model, (gltf) => {
      const m = gltf.scene; const box = new THREE.Box3().setFromObject(m); const size = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
      m.position.sub(c); const s = 3.3 / Math.max(size.x, size.y, size.z); const wrapG = new THREE.Group(); wrapG.add(m); wrapG.scale.setScalar(s);
      ditherize(wrapG, DU); rig.remove(model); model = wrapG; rig.add(wrapG);
    }, undefined, () => {});
  }

  // cards
  type C = { d: HeroCard; mesh: THREE.Mesh; u: any; a: number; y: number; r: number; s: number; tilt: number; pos: THREE.Vector3; vel: THREE.Vector3; spin: THREE.Vector3; focus: number; match: number; hover: number; born: number; rad: number; fade: number };
  const list: C[] = [];
  const n = cards.length;
  cards.forEach((d, i) => {
    const w = d.land ? 1.75 : 1.3, h = d.land ? 1.3 : 1.62;
    const tex = cardTexture(d, d.land ? 640 : 512, d.land ? 476 : 640);
    const u = { map: { value: tex }, uBlur: { value: 0 }, uAlpha: { value: 1 }, uGlitch: { value: 0 }, uTime: { value: 0 }, uHover: { value: 0 }, uBend: { value: .05 }, uFlutter: { value: 0 }, uAspect: { value: new THREE.Vector2(w / h, 1) } };
    const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: cardVert, fragmentShader: cardFrag, transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 20, 20), mat); mesh.userData.i = i;
    const golden = i * 2.39996;
    const c: C = { d, mesh, u, a: golden, y: ((i + .5) / n) * 2 - 1, r: 1, s: .82 + ((i * 7) % 5) * .09, tilt: ((i * 13) % 7 - 3) * .06, pos: new THREE.Vector3(), vel: new THREE.Vector3(), spin: new THREE.Vector3(), focus: 0, match: 1, hover: 0, born: env.reduced ? 1 : 0, rad: .36 + .64 * ((i * .618034) % 1), fade: 1 };
    mesh.scale.setScalar(.001);
    scene.add(mesh); list.push(c);
  });

  // post pass (wide-lens distortion, edge smear, fringe)
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: env.lowPower ? 0 : 4 });
  const post = new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uK: { value: -.05 }, uCA: { value: .006 }, uSmear: { value: .05 }, uFlash: { value: 0 }, uTaps: { value: env.lowPower ? 3 : 7 } }, vertexShader: postVert, fragmentShader: postFrag, depthTest: false, depthWrite: false });
  const postScene = new THREE.Scene(); const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));

  // state
  let W = 1, H = 1, visW = 10, visH = 6, running = true, visible = true, progress = 0, filter = 'All', zeroG = false;
  // vortex: idle spin, slows on hover, follows the cursor while dragged, coasts with inertia after release
  const BASE = env.reduced ? 0 : .22;
  let spinV = BASE, slow = 1, drag = false, dragAng = 0, dragDelta = 0, hovered: C | null = null;
  const rot = { x: 0, y: -.45, vx: 0, vy: 0 }; const camP = { x: 0, y: 0 };
  const dis = { burst: 0, move: 0 }; let overModel = false; const lastNdc = new THREE.Vector2(); const sp = { x: 0, y: 0 };
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2(-9, -9); let pointerIn = false;

  const resize = () => {
    const r = canvas.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    const dpr = Math.min(devicePixelRatio, dprCap); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    rt.setSize(Math.floor(W * dpr), Math.floor(H * dpr)); post.uniforms.uRes.value.set(W, H);
    cam.aspect = W / H; cam.updateProjectionMatrix();
    visH = 2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.z; visW = visH * cam.aspect;
    const sc = clamp(W / 1400, .62, 1.1); rig.scale.setScalar(sc * (W < 768 ? 1.05 : 1));
    DU.uDPx.value = Math.max(3, Math.round(4.5 * dpr)); DU.uDRad.value = 3.3 * rig.scale.x * (H / visH) * dpr * .62;
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(canvas);
  const onVis = () => (running = !document.hidden); document.addEventListener('visibilitychange', onVis);

  // pointer
  const local = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
  // pointer angle around the vortex centre, in the squashed ellipse the cards travel on
  const angleOf = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); const dx = (e.clientX - r.left - r.width / 2) / (r.width * .5); const dy = -(e.clientY - r.top - r.height / 2) / (r.height * .38); return { a: Math.atan2(dy, dx), d: Math.hypot(dx, dy) }; };
  const onMove = (e: PointerEvent) => { local(e); pointerIn = true; };
  const onDragMove = (e: PointerEvent) => {
    if (!drag) return; const { a, d } = angleOf(e); let da = a - dragAng; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2;
    dragAng = a; dragDelta -= da * Math.min(1, d / .18);
  };
  addEventListener('pointermove', onDragMove);
  const onLeave = () => { pointerIn = false; ndc.set(-9, -9); };
  const onDown = (e: PointerEvent) => { local(e); drag = true; dragAng = angleOf(e).a; dragDelta = 0; downAt = performance.now(); downX = e.clientX; downY = e.clientY; canvas.classList.add('is-drag'); };
  let downAt = 0, downX = 0, downY = 0;
  const onUp = (e: PointerEvent) => {
    if (!drag) return; drag = false; canvas.classList.remove('is-drag'); if (performance.now() - downAt > 350 || Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
    local(e); ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects(list.map((c) => c.mesh))[0];
    if (hit) { const c = list[hit.object.userData.i]; glitch(c); opts.onOpen(c.d, screenRect(c)); return; }
    if (ray.intersectObject(rig, true)[0]) api.shutter();
  };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown); addEventListener('pointerup', onUp);

  const glitch = (c: C, amt = .7) => { gsap.fromTo(c.u.uGlitch, { value: amt }, { value: 0, duration: .6, ease: 'power3.out' }); };
  const screenRect = (c: C) => {
    const v = new THREE.Vector3(); const box = new THREE.Box3().setFromObject(c.mesh); const r = canvas.getBoundingClientRect();
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    [[box.min.x, box.min.y], [box.max.x, box.max.y], [box.min.x, box.max.y], [box.max.x, box.min.y]].forEach(([x, y]) => { v.set(x, y, c.pos.z).project(cam); const sx = r.left + (v.x * .5 + .5) * r.width, sy = r.top + (-v.y * .5 + .5) * r.height; minX = Math.min(minX, sx); maxX = Math.max(maxX, sx); minY = Math.min(minY, sy); maxY = Math.max(maxY, sy); });
    return new DOMRect(minX, minY, maxX - minX, maxY - minY);
  };

  const tmp = new THREE.Vector3(); const pw = new THREE.Vector3();
  let last = performance.now(), time = 0, dragMix = 0; const mix1 = (a: number, b: number, t: number) => a + (b - a) * t;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!running || !visible) return;
    time += dt;
    const k = (x: number) => 1 - Math.exp(-dt * x);

    slow += ((hovered && !drag ? .12 : 1) - slow) * k(2.6);
    if (drag) spinV += (clamp(dragDelta / Math.max(dt, .004), -9, 9) - spinV) * k(9);
    else spinV += (BASE - spinV) * k(.6);
    dragDelta = 0;
    const step = spinV * slow * dt;

    // pointer in world on z=0 plane
    ray.setFromCamera(ndc, cam); const hasP = pointerIn && ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), pw);

    // hover
    let nh: C | null = null;
    if (pointerIn && !drag) { const hit = ray.intersectObjects(list.map((c) => c.mesh))[0]; if (hit) nh = list[hit.object.userData.i]; }
    if (nh !== hovered) { if (nh) glitch(nh, .45); hovered = nh; opts.onHover(nh ? nh.d : null); canvas.classList.toggle('is-hover', !!nh); }

    const small = W < 768; const Rx = small ? visW * .6 : Math.min(visW * .4, 8.2), Rz = small ? 2.4 : 3.6, Ry = small ? visH * .36 : Math.min(visH * .4, 3.4);
    const spread = 1 + progress * 1.6; dragMix += ((drag ? 1 : 0) - dragMix) * k(6);
    list.forEach((c, i) => {
      const match = filter === 'All' || c.d.kind === filter ? 1 : 0; c.match += (match - c.match) * k(4);
      // inner cards turn faster and the whole swirl drains slowly toward the centre, then refills from the rim
      c.a += step * mix1(Math.pow(.62 / c.rad, .75), 1, dragMix);
      c.rad -= Math.min(Math.abs(step), .5 * dt) * .07;
      let snap = false;
      if (c.rad < .36) { c.rad += .64; c.fade = 0; snap = true; }
      c.fade += (1 - c.fade) * k(1.1);
      const a = c.a, R = c.rad;
      const rr = (c.match > .5 ? 1 : 1.25) * spread * (.78 + c.match * .22) * R * (small ? 1.12 : 1.32);
      tmp.set(Math.cos(a) * Rx * rr, (c.y * .38 - Math.sin(a) * .78) * Ry * rr * (1 + progress * .4) + Math.sin(time * .45 + i) * .08, Math.sin(a) * Rz * rr + (c.match - 1) * 3);
      if (zeroG) {
        c.vel.multiplyScalar(Math.pow(.6, dt));
        if (hasP) { const dx = c.pos.x - pw.x, dy = c.pos.y - pw.y; const d2 = dx * dx + dy * dy; if (d2 < 9) { const f = (9 - d2) * .9 * dt; c.vel.x += dx * f; c.vel.y += dy * f; } }
        c.vel.x += Math.sin(time * .3 + i) * .02 * dt; c.vel.y += Math.cos(time * .27 + i * 2) * .02 * dt;
        c.pos.addScaledVector(c.vel, dt * 60 * .016);
        const bx = visW * .48, by = visH * .46;
        if (Math.abs(c.pos.x) > bx) { c.vel.x *= -1; c.pos.x = Math.sign(c.pos.x) * bx; }
        if (Math.abs(c.pos.y) > by) { c.vel.y *= -1; c.pos.y = Math.sign(c.pos.y) * by; }
        if (c.pos.z > 5 || c.pos.z < -6) { c.vel.z *= -1; c.pos.z = clamp(c.pos.z, -6, 5); }
        c.mesh.rotation.x += c.spin.x * dt; c.mesh.rotation.y += c.spin.y * dt; c.mesh.rotation.z += c.spin.z * dt;
      } else {
        if (snap) c.pos.copy(tmp); else c.pos.lerp(tmp, k(7));
        const ry = Math.atan2(c.pos.x, 17 - c.pos.z) * .9 + Math.sin(a) * .35;
        c.mesh.rotation.y += (ry - c.mesh.rotation.y) * k(4);
        c.mesh.rotation.x += (-c.pos.y * .04 - c.mesh.rotation.x) * k(4);
        c.mesh.rotation.z += (c.tilt + Math.cos(a) * .3 * Math.sign(spinV || 1) - c.mesh.rotation.z) * k(4);
      }
      c.mesh.position.copy(c.pos);
      // focus follows the pointer (rack focus), depth blurs far cards
      c.hover += ((hovered === c ? 1 : 0) - c.hover) * k(10);
      tmp.copy(c.pos).project(cam);
      const pd = pointerIn ? Math.hypot((tmp.x - ndc.x) * cam.aspect, tmp.y - ndc.y) : 1.2;
      const depth = clamp((-c.pos.z - .5) / 5, 0, 1);
      const blur = env.lowPower ? 0 : clamp((pd - .35) * .55, 0, .7) + depth * .8 - c.hover;
      c.u.uBlur.value += (clamp(blur, 0, 1.2) * (1 - progress) - c.u.uBlur.value) * k(6);
      c.u.uAlpha.value = clamp(c.fade * clamp((R - .36) / .1, 0, 1) * c.born * (.2 + c.match * .8) * (1 - progress * .9), 0, 1);
      c.u.uHover.value = c.hover; c.u.uFlutter.value = c.hover; c.u.uTime.value = time;
      c.u.uBend.value = .05 + Math.abs(tmp.x) * .1;
      const sc = c.s * c.born * (.5 + .5 * c.fade) * (.55 + .45 * R) * (1 + c.hover * .14) * (small ? .62 : 1);
      c.mesh.scale.setScalar(Math.max(.001, sc));
      c.mesh.renderOrder = Math.round(c.pos.z * 10);
    });

    // centrepiece follows the pointer on a spring, floats when idle
    // rotation: a slow idle sway, plus a share that follows where the cursor is
    sp.x += ((pointerIn ? ndc.x : 0) - sp.x) * k(4); sp.y += ((pointerIn ? ndc.y : 0) - sp.y) * k(4);
    const tx = -.38 + Math.sin(time * .32) * .22 + sp.x * .75 + progress * 1.4;
    const ty = Math.sin(time * .5) * .06 - sp.y * .38 + progress * .4;
    // dither break-up: a burst as the cursor enters the camera, then a trail that follows fast movement and heals
    const over = !env.reduced && pointerIn && !nh && !drag && ray.intersectObject(rig, true).length > 0;
    const pv = Math.hypot((ndc.x - lastNdc.x) * cam.aspect, ndc.y - lastNdc.y) / Math.max(dt, .004); lastNdc.copy(ndc);
    if (over && !overModel) { gsap.killTweensOf(dis); gsap.timeline().to(dis, { burst: 1, duration: .09, ease: 'power2.out' }).to(dis, { burst: 0, duration: .7, ease: 'power2.inOut' }); opts.onModel?.(); }
    overModel = over;
    dis.move += ((over ? clamp(pv * .22, 0, .5) : 0) - dis.move) * k(over ? 9 : 5);
    DU.uDis.value = Math.max(dis.burst, dis.move); DU.uDT.value = time;
    const dprNow = renderer.getPixelRatio(); DU.uDMouse.value.set((ndc.x * .5 + .5) * W * dprNow, (ndc.y * .5 + .5) * H * dprNow);
    rot.vy += (tx - rot.y) * 26 * dt - rot.vy * 6.5 * dt; rot.vx += (ty - rot.x) * 26 * dt - rot.vx * 6.5 * dt;
    rot.y += rot.vy * dt; rot.x += rot.vx * dt;
    rig.rotation.set(rot.x, rot.y, Math.sin(time * .4) * .03);
    rig.position.y = (env.reduced ? 0 : Math.sin(time * .8) * .14) - progress * 2.2;
    rig.position.z = progress * 3;
    camP.x += ((pointerIn ? ndc.x * .9 : 0) - camP.x) * k(2); camP.y += ((pointerIn ? ndc.y * .5 : 0) - camP.y) * k(2);
    cam.position.x = camP.x; cam.position.y = camP.y; cam.lookAt(0, 0, 0);
    post.uniforms.uSmear.value = .05 + Math.min(.06, Math.abs(spinV * slow) * .05) + progress * .12;

    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
  };
  let raf = requestAnimationFrame(loop);

  const api: HeroApi = {
    ok: true,
    intro() {
      if (env.reduced) { list.forEach((c) => (c.born = 1)); return; }
      rig.scale.multiplyScalar(1); const s0 = rig.scale.x;
      gsap.fromTo(rig.scale, { x: s0 * .4, y: s0 * .4, z: s0 * .4 }, { x: s0, y: s0, z: s0, duration: 1.8, ease: 'expo.out' });
      gsap.fromTo(rot, { y: -3.2 }, { y: -.45, duration: 2, ease: 'expo.out' });
      list.forEach((c, i) => { c.pos.set(0, 0, 0); gsap.to(c, { born: 1, duration: 1.4, ease: 'back.out(1.3)', delay: .25 + i * .045 }); });
      spinV = 2.4;
    },
    setProgress(p) { progress = p; },
    setFilter(kf) { filter = kf; list.forEach((c) => glitch(c)); spinV += .9; },
    setZeroG(v) {
      zeroG = v;
      if (v) list.forEach((c) => { c.vel.set((Math.random() - .5) * 2.4, (Math.random() - .5) * 2.4, (Math.random() - .5) * 1.2); c.spin.set((Math.random() - .5) * .8, (Math.random() - .5) * 1.2, (Math.random() - .5) * .6); });
    },
    shutter() {
      const { lens } = (model as any).userData || {};
      if (lens) gsap.fromTo(lens.position, { z: .4 }, { z: .55, duration: .9, ease: 'elastic.out(1,.35)' });
      gsap.fromTo(post.uniforms.uFlash, { value: .9 }, { value: 0, duration: .7, ease: 'expo.out' });
      rot.vy += 6;
    },
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis);
      removeEventListener('pointerup', onUp); removeEventListener('pointermove', onDragMove);
      scene.traverse((o: any) => { o.geometry?.dispose?.(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => { m.map?.dispose?.(); m.uniforms?.map?.value?.dispose?.(); m.dispose(); }); } });
      rt.dispose(); envTex.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
  return api;
}
