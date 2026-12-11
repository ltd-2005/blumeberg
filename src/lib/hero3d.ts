import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap, env, pointer, clamp, photoOf } from './core';
import type { Img } from '../data';
import { perf, onTier } from './perf';

export type HeroCard = { id: string; name: string; kind: string; sub: string; img: Img; land?: boolean };
export type HeroApi = {
  intro(): void; setProgress(p: number): void; setFilter(k: string): void; setZeroG(v: boolean): void;
  shutter(): void; destroy(): void; ok: boolean; ready: Promise<void>;
};

/* ---------- textures from placeholder tints ---------- */
// draw a loaded photo over the tinted card (cover fit), keep the name and price on a soft scrim
function paintPhoto(tex: THREE.CanvasTexture, im: HTMLImageElement, c: HeroCard) {
  const cv = tex.image as HTMLCanvasElement; const g = cv.getContext('2d')!; const w = cv.width, h = cv.height;
  const s = Math.max(w / im.naturalWidth, h / im.naturalHeight); const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
  g.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
  const sc = g.createLinearGradient(0, 0, 0, h * .42); sc.addColorStop(0, 'rgba(10,12,14,.55)'); sc.addColorStop(1, 'rgba(10,12,14,0)'); g.fillStyle = sc; g.fillRect(0, 0, w, h * .42);
  g.fillStyle = 'rgba(255,255,255,.95)'; g.font = `600 ${Math.round(w * .085)}px "Anybody Variable", sans-serif`; g.textBaseline = 'top'; g.fillText(c.name, w * .07, w * .07);
  g.font = `500 ${Math.round(w * .042)}px "Geist Variable", sans-serif`; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText(c.sub, w * .07, w * .07 + w * .1);
  tex.needsUpdate = true;
}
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
    // depth blur: five reads from a smaller copy of the picture (its mipmap) look as soft as nine sharp reads and cost about half
    float r = uBlur * .021; float b = uBlur * 2.2; vec2 o = vec2(r, r * uAspect.x);
    c = texture2D(map, clamp(uv, 0., 1.), b) * .28
      + (texture2D(map, clamp(uv + o, 0., 1.), b) + texture2D(map, clamp(uv - o, 0., 1.), b)
      + texture2D(map, clamp(uv + vec2(o.x, -o.y), 0., 1.), b) + texture2D(map, clamp(uv + vec2(-o.x, o.y), 0., 1.), b)) * .18;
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
  // the smear and colour fringe only exist near the edges; everywhere else one read is enough
  if (e < .0005) { acc = texture2D(tDiffuse, uv); wsum = 1.; }
  else for (int i = 0; i < 7; i++) {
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
    float shift = (dHash(vec2(row, tt)) - .5) * 18. * uDis * uDis * smoothstep(1.6, .2, distance(gl_FragCoord.xy, uDMouse) / uDRad);
    vec2 cell = floor((gl_FragCoord.xy + vec2(shift * uDPx, 0.)) / uDPx);
    float fall = smoothstep(1., 0., distance(gl_FragCoord.xy, uDMouse) / uDRad);
    dAmt = uDis * mix(.03, 1.25, fall * fall) + (dHash(vec2(row * 1.7, tt + 3.)) - .5) * .45 * uDis * (.15 + .85 * fall);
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

/* ---------- how a supplied .glb sits in the scene: its longest side in scene units, an extra turn (x, y, z in radians) so its lens faces the visitor, and how strongly it reflects the room ---------- */
// Dither break-up on the camera when the cursor is over it. Switched off at Đạt's request (2026-12-11); set to true to bring it back.
const HOVER_BREAKUP = false;

const MODEL = { size: 4.375, turn: [0, 0, 0] as [number, number, number], shine: 1.15 };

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
  catch { document.documentElement.classList.add('no-webgl'); return { ok: false, ready: Promise.resolve(), intro() {}, setProgress() {}, setFilter() {}, setZeroG() {}, shutter() {}, destroy() {} }; }
  // Quality follows the site's frame monitor (perf.ts). Each step renders fewer pixels, with lighter edge smoothing (MSAA) and fewer reads in the lens pass.
  // Pixels are set by a budget rather than a fixed ratio, so a big 4K or 5K screen does not render four times the work of a laptop.
  const TIERS = [{ cap: 1.5, budget: 4.6e6, msaa: 4, taps: 7 }, { cap: 1.5, budget: 2.8e6, msaa: 2, taps: 5 }, { cap: 1.25, budget: 1.6e6, msaa: 0, taps: 3 }];
  let Q = TIERS[Math.min(2, perf.tier)];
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
  // The camera. With a .glb set, the scene waits for it (fading it in when it arrives) and only falls back to the built-in stand-in if the file fails to load.
  let model: THREE.Object3D = new THREE.Group(); rig.add(model); let dead = false;
  const useStandIn = () => { rig.remove(model); model = buildCamera(new THREE.Color(opts.accent)); ditherize(model, DU); rig.add(model); };
  if (!opts.model) useStandIn();
  else import('three/addons/loaders/GLTFLoader.js').then(({ GLTFLoader }) => {
    new GLTFLoader().load(opts.model!, (gltf) => {
      const m = gltf.scene; const box = new THREE.Box3().setFromObject(m); const size = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
      m.position.sub(c); const s = MODEL.size / Math.max(size.x, size.y, size.z); const wrapG = new THREE.Group(); wrapG.add(m); wrapG.scale.setScalar(s);
      wrapG.rotation.set(MODEL.turn[0], MODEL.turn[1], MODEL.turn[2]);
      const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      m.traverse((o: any) => {
        if (!o.isMesh) return;
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((mat: any) => {
          // solid surfaces: no blending (it breaks depth sorting and the dither break-up), crisp textures at glancing angles
          if (!mat.alphaTest && mat.opacity === 1) { mat.transparent = false; mat.depthWrite = true; }
          mat.envMapIntensity = MODEL.shine;
          ['map', 'normalMap', 'roughnessMap', 'metalnessMap'].forEach((k) => { if (mat[k]) mat[k].anisotropy = aniso; });
        });
      });
      ditherize(wrapG, DU);
      // its shaders are compiled first (in the background where the browser allows), so the frame it appears on does not stall
      const show = () => { if (dead) return; rig.remove(model); model = wrapG; rig.add(wrapG); if (!env.reduced) gsap.from(wrapG.scale, { x: s * .82, y: s * .82, z: s * .82, duration: 1.1, ease: 'expo.out' }); };
      (renderer as any).compileAsync ? renderer.compileAsync(wrapG, cam, scene).then(show, show) : show();
    }, undefined, useStandIn);
  }).catch(useStandIn);

  // cards
  type C = { d: HeroCard; mesh: THREE.Mesh; u: any; a: number; h: number; y: number; r: number; s: number; tilt: number; pos: THREE.Vector3; vel: THREE.Vector3; spin: THREE.Vector3; focus: number; match: number; hover: number; born: number; rad: number; fade: number };
  const list: C[] = [];
  const n = cards.length;
  cards.forEach((d, i) => {
    const land = i % 4 !== 2;
    const w = land ? 1.75 : 1.3, h = land ? 1.3 : 1.62;
    const tex = cardTexture(d, land ? 640 : 512, land ? 476 : 640);
    const photo = photoOf(d.img); if (photo) { const im = new Image(); im.decoding = 'async'; im.onload = () => { paintPhoto(tex, im, d); }; im.src = photo.url(800); }
    const u = { map: { value: tex }, uBlur: { value: 0 }, uAlpha: { value: 1 }, uGlitch: { value: 0 }, uTime: { value: 0 }, uHover: { value: 0 }, uBend: { value: .05 }, uFlutter: { value: 0 }, uAspect: { value: new THREE.Vector2(w / h, 1) } };
    const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: cardVert, fragmentShader: cardFrag, transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 20, 20), mat); mesh.userData.i = i;
    const golden = i * 2.39996;
    const c: C = { d, mesh, u, a: golden, h: (i + .5) / n, y: ((i + .5) / n) * 2 - 1, r: 1, s: .82 + ((i * 7) % 5) * .09, tilt: ((i * 13) % 7 - 3) * .06, pos: new THREE.Vector3(), vel: new THREE.Vector3(), spin: new THREE.Vector3(), focus: 0, match: 1, hover: 0, born: env.reduced ? 1 : 0, rad: .92 + .08 * ((i * .618034) % 1), fade: 1 };
    mesh.scale.setScalar(.001);
    scene.add(mesh); list.push(c);
  });

  // post pass (wide-lens distortion, edge smear, fringe)
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: Q.msaa });
  const post = new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uK: { value: -.05 }, uCA: { value: .006 }, uSmear: { value: .05 }, uFlash: { value: 0 }, uTaps: { value: Q.taps } }, vertexShader: postVert, fragmentShader: postFrag, depthTest: false, depthWrite: false });
  const postScene = new THREE.Scene(); const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));

  // state
  let W = 1, H = 1, visW = 10, visH = 6, running = true, visible = true, progress = 0, filter = 'All', zeroG = false;
  // vortex: idle spin, slows on hover, follows the cursor while dragged, coasts with inertia after release
  // The cards sit on a fixed lattice wrapped around the orbit: equal steps of distance along the ellipse and equal steps of height.
  // The whole lattice turns and climbs as one piece, so the gap between neighbours stays the same; a card that leaves the top comes back in at the bottom.
  const BASE = env.reduced ? 0 : .154;   // turn speed, radians a second
  const RISE = env.reduced ? 0 : .34;    // climb speed, world units a second
  const ARC_N = 256; const arcT = new Float32Array(ARC_N + 1); let arcQ = -1, arcLen = 6.283;
  const buildArc = (q: number) => {
    arcQ = q; let s = 0, px = 1, pz = 0; arcT[0] = 0;
    for (let j = 1; j <= ARC_N; j++) { const a = (j / ARC_N) * Math.PI * 2; const x = Math.cos(a), z = Math.sin(a) * q; s += Math.hypot(x - px, z - pz); arcT[j] = s; px = x; pz = z; }
    for (let j = 1; j <= ARC_N; j++) arcT[j] /= s; arcLen = s;
  };
  // phase (radians, 2 pi a lap, equal distance per radian) to the real angle on the ellipse
  const angAt = (ph: number) => {
    let u = ph / (Math.PI * 2); u -= Math.floor(u); let lo = 0, hi = ARC_N;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (arcT[mid] <= u) lo = mid; else hi = mid; }
    return ((lo + (u - arcT[lo]) / ((arcT[hi] - arcT[lo]) || 1)) / ARC_N) * Math.PI * 2;
  };
  const orbit = () => { const small = W < 768; return { small, Rx: small ? visW * .43 : Math.min(visW * .4, 7.6), Rz: small ? 1.9 : 2.9, k: 1 }; };
  // height of the loop: tall enough that even the farthest card is fully off screen when it wraps
  const TILT = .5; const loopH = () => visH * 1.24 + 3.2;
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const layout = () => {
    const o = orbit(); buildArc(o.Rz / o.Rx); const P = arcLen * o.Rx * o.k * .96, Hr = loopH();
    // pick the lattice step that keeps the nearest neighbours as far apart as possible
    let best = 1, bestD = -1;
    for (let m = 1; m < n; m++) {
      if (gcd(m, n) !== 1) continue; let dmin = 1e9;
      for (let j = 1; j < n; j++) { let du = ((j * m) % n) / n; du = Math.min(du, 1 - du); let dv = j / n; dv = Math.min(dv, 1 - dv); dmin = Math.min(dmin, Math.hypot(du * P, dv * Hr)); }
      if (dmin > bestD) { bestD = dmin; best = m; }
    }
    list.forEach((c, i) => { c.a = (((i * best) % n) / n) * Math.PI * 2; c.h = (i + .5) / n; });
  };
  let spinV = BASE, slow = 1, drag = false, dragAng = 0, dragDelta = 0, hovered: C | null = null;
  const rot = { x: 0, y: -.45, vx: 0, vy: 0 }; const camP = { x: 0, y: 0 };
  const dis = { burst: 0, move: 0 }; let overModel = false; const lastNdc = new THREE.Vector2(); const sp = { x: 0, y: 0 };
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2(-9, -9); let pointerIn = false;

  const resize = () => {
    const r = canvas.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    const dpr = Math.max(.6, Math.min(devicePixelRatio || 1, Q.cap, Math.sqrt(Q.budget / (W * H)))); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    // on sharp screens the pixels are already small, so two samples smooth edges as well as four did; that halves the memory the scene is drawn into
    const msaa = Q.msaa === 4 && dpr >= 1.4 ? 2 : Q.msaa; if (rt.samples !== msaa) { rt.samples = msaa; rt.dispose(); }
    rt.setSize(Math.floor(W * dpr), Math.floor(H * dpr)); post.uniforms.uRes.value.set(W, H);
    cam.aspect = W / H; cam.updateProjectionMatrix();
    visH = 2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.z; visW = visH * cam.aspect;
    const sc = clamp(W / 1400, .62, 1.1); rig.scale.setScalar(sc * (W < 768 ? 1.05 : 1));
    DU.uDPx.value = Math.max(3, Math.round(4.5 * dpr)); DU.uDRad.value = 3.3 * rig.scale.x * (H / visH) * dpr * .36;
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize(); layout();
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(canvas);
  const offTier = onTier((t) => {
    const nq = TIERS[Math.min(2, t)]; if (nq === Q) return; Q = nq;
    post.uniforms.uTaps.value = Q.taps; resize();
  });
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
    const hit = ray.intersectObjects(meshes, false)[0];
    if (hit) { const c = list[hit.object.userData.i]; glitch(c); opts.onOpen(c.d, screenRect(c)); return; }
    if (ray.intersectObject(proxy, false)[0]) api.shutter();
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
  const meshes = list.map((c) => c.mesh); const zPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  // an invisible box around the camera stands in for it when testing the cursor, so the test costs twelve triangles instead of thousands
  const proxy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.1, 2.5), new THREE.MeshBasicMaterial({ visible: false })); rig.add(proxy);
  let frame = 0, overNow = false;
  let last = performance.now(), time = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
    // nothing is drawn while the tab is hidden, the hero is scrolled away, or a window covers it
    if (!running || !visible || perf.covered) return;
    time += dt; frame++;
    const k = (x: number) => 1 - Math.exp(-dt * x);

    slow += ((hovered && !drag ? .12 : 1) - slow) * k(2.6);
    if (drag) spinV += (clamp(dragDelta / Math.max(dt, .004), -9, 9) - spinV) * k(9);
    else spinV += (BASE - spinV) * k(.6);
    dragDelta = 0;
    const step = spinV * slow * dt;

    // pointer in world on z=0 plane
    ray.setFromCamera(ndc, cam); const hasP = pointerIn && ray.ray.intersectPlane(zPlane, pw);

    // hover
    let nh: C | null = hovered;
    if (!pointerIn || drag) nh = null; else if (frame % 2 === 0) { const hit = ray.intersectObjects(meshes, false)[0]; nh = hit ? list[hit.object.userData.i] : null; }
    if (nh !== hovered) { if (nh) glitch(nh, .45); hovered = nh; opts.onHover(nh ? nh.d : null); canvas.classList.toggle('is-hover', !!nh); }

    const { small, Rx, Rz, k: orbK } = orbit(); if (Math.abs(Rz / Rx - arcQ) > 1e-4) buildArc(Rz / Rx);
    const Hr = loopH(); const rise = (RISE * slow * dt) / Hr;
    const spread = 1 + progress * 1.6;
    list.forEach((c, i) => {
      const match = filter === 'All' || c.d.kind === filter ? 1 : 0; c.match += (match - c.match) * k(4);
      // every card turns and climbs by the same amount, so they keep their distance from one another
      c.a += step; c.h += rise;
      let snap = false;
      if (c.h >= 1) { c.h -= 1; snap = true; } else if (c.h < 0) { c.h += 1; snap = true; }
      const a = angAt(c.a), R = c.rad;
      const rr = (c.match > .5 ? 1 : 1.25) * spread * (.78 + c.match * .22) * R * orbK;
      tmp.set(Math.cos(a) * Rx * rr, (c.h - .5) * Hr * (1 + progress * .4) - Math.sin(a) * TILT + Math.sin(time * .45 + i) * .05, Math.sin(a) * Rz * rr + (c.match - 1) * 3);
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
      const blur = perf.tier >= 2 ? 0 : clamp((pd - .35) * .55, 0, .7) + depth * .8 - c.hover;
      c.u.uBlur.value += (clamp(blur, 0, 1.2) * (1 - progress) - c.u.uBlur.value) * k(6);
      const back = zeroG ? 0 : clamp(-c.pos.z / (Rz * .9), 0, 1);   // cards on the far side sink into the haze, so the near ring reads cleanly
      c.u.uAlpha.value = clamp(clamp((Math.min(c.h, 1 - c.h) * Hr) / .4, 0, 1) * (1 - back * back * .6) * c.born * (.2 + c.match * .8) * (1 - progress * .9), 0, 1);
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
    if (frame % 2 === 0) overNow = pointerIn && ray.intersectObject(proxy, false).length > 0;
    const over = !env.reduced && pointerIn && !nh && !drag && overNow;
    const pv = Math.hypot((ndc.x - lastNdc.x) * cam.aspect, ndc.y - lastNdc.y) / Math.max(dt, .004); lastNdc.copy(ndc);
    if (over && !overModel && HOVER_BREAKUP) { gsap.killTweensOf(dis); gsap.timeline().to(dis, { burst: 1, duration: .09, ease: 'power2.out' }).to(dis, { burst: 0, duration: .7, ease: 'power2.inOut' }); }
    if (over && !overModel) opts.onModel?.();
    overModel = over;
    dis.move += ((over && HOVER_BREAKUP ? clamp(pv * .22, 0, .5) : 0) - dis.move) * k(over ? 9 : 5);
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
  // resolves once the first frame has been drawn (that frame compiles the shaders and uploads the textures, the slowest one)
  let readyRes = () => {}; const ready = new Promise<void>((r) => (readyRes = r)); requestAnimationFrame(() => requestAnimationFrame(() => readyRes()));

  const api: HeroApi = {
    ok: true, ready,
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
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); offTier(); document.removeEventListener('visibilitychange', onVis);
      removeEventListener('pointerup', onUp); removeEventListener('pointermove', onDragMove);
      scene.traverse((o: any) => { o.geometry?.dispose?.(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => { m.map?.dispose?.(); m.uniforms?.map?.value?.dispose?.(); m.dispose(); }); } });
      rt.dispose(); envTex.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
  return api;
}
