import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap, env, pointer, clamp, photoOf, place, spot, heroModelDone } from './core';
import type { Img } from '../data';
import { perf, onTier, floorTier, weakGpu } from './perf';

export type HeroCard = { id: string; name: string; kind: string; sub: string; img: Img; land?: boolean };
export type HeroApi = {
  intro(): void; setProgress(p: number): void; setFilter(k: string): void; setZeroG(v: boolean): void;
  shutter(): void; destroy(): void; ok: boolean; ready: Promise<void>;
};

/* ---------- textures from placeholder tints ---------- */
// draw a loaded photo over the tinted card (cover fit), keep the name and price on a soft scrim
// Every card is a polaroid: a warm white frame, slightly thicker at the bottom, with the name written in the bottom strip.
const PAPER = '#F4F2EC', INK = '#1E2023';
export const frameOf = (w: number, h: number) => { const m = Math.round(w * .055), b = Math.round(w * .2); return { x: m, y: m, w: w - m * 2, h: h - m - b, b }; };
// The photo arrives as an ImageBitmap that was decoded and scaled to the frame off the main thread (see loadCardPhoto), so drawing it is a plain copy.
function paintPhoto(tex: THREE.CanvasTexture, bm: ImageBitmap) {
  const cv = tex.image as HTMLCanvasElement; const g = cv.getContext('2d')!; const f = frameOf(cv.width, cv.height);
  const s = Math.max(f.w / bm.width, f.h / bm.height); const dw = bm.width * s, dh = bm.height * s;
  g.save(); g.beginPath(); g.rect(f.x, f.y, f.w, f.h); g.clip();
  g.drawImage(bm, f.x + (f.w - dw) / 2, f.y + (f.h - dh) / 2, dw, dh);
  innerShade(g, f); g.restore();
  tex.needsUpdate = true;
}
// Fetches a card photo and decodes it off the main thread (createImageBitmap from a blob decodes on a worker), along with its
// average colour from a second, 4 x 4 decode. Drawing a freshly loaded <img> into a canvas decodes it on the main thread instead:
// 30-50 ms a photo on a laptop, and the sixteen card photos used to land together, which froze the page for up to a second.
// Low fetch priority: on a slow line the camera's loader code and the page's own first-screen files go first.
const avgCtx = () => { const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!; g.canvas.width = g.canvas.height = 4; return g; };
let avgG: CanvasRenderingContext2D | null = null;
async function loadCardPhoto(url: string): Promise<{ bm: ImageBitmap; avg: THREE.Color } | null> {
  try {
    const res = await fetch(url, { priority: 'low' } as RequestInit); if (!res.ok) return null; const blob = await res.blob();
    const [bm, tiny] = await Promise.all([createImageBitmap(blob), createImageBitmap(blob, { resizeWidth: 4, resizeHeight: 4, resizeQuality: 'medium' })]);
    const g = (avgG ||= avgCtx()); g.clearRect(0, 0, 4, 4); g.drawImage(tiny, 0, 0); tiny.close();
    const d = g.getImageData(0, 0, 4, 4).data; let r = 0, gr = 0, bl = 0; for (let i = 0; i < 64; i += 4) { r += d[i]; gr += d[i + 1]; bl += d[i + 2]; }
    return { bm, avg: new THREE.Color().setRGB(r / 4080, gr / 4080, bl / 4080, THREE.SRGBColorSpace) };
  } catch { return null; }
}
// Card pictures survive a page change: coming back to the home page rebuilds the 3D scene, but not the sixteen polaroids or their photos.
const cardCache = new Map<string, { cv: HTMLCanvasElement; col: THREE.Color; done: boolean }>();
// a faint shadow just inside the photo's edge, as on a real print
function innerShade(g: CanvasRenderingContext2D, f: ReturnType<typeof frameOf>) {
  g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 2; g.strokeRect(f.x + 1, f.y + 1, f.w - 2, f.h - 2);
}
let grainCv: HTMLCanvasElement | null = null;
function paperGrain() {
  if (grainCv) return grainCv;
  const w = 512, h = 512; grainCv = document.createElement('canvas'); grainCv.width = w; grainCv.height = h; const g = grainCv.getContext('2d')!;
  for (let i = 0; i < w * h / 90; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},${(Math.random() * .05).toFixed(3)})`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
  return grainCv;
}
// Card texture sizes: 20% smaller on each side than the first 640 x 512 / 512 x 635 (Đạt, 2026-12-17): a third fewer texels to draw,
// upload and keep on the graphics card. A card is drawn at most about 450 px wide on a laptop, so the picture looks the same.
const CARD_PX = 512, CARD_PX_S = 410, CARD_PX_T = 508;
function cardTexture(c: HeroCard, w: number, h: number) {
  // a canvas kept in ordinary memory, not on the graphics card: it is only ever copied into a texture, and sixteen card-side canvases
  // would hold graphics memory for nothing
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d', { willReadFrequently: true })!;
  // the frame: warm white paper with a little grain (one grain sheet, drawn once and shared by every card)
  g.fillStyle = PAPER; g.fillRect(0, 0, w, h);
  g.drawImage(paperGrain(), 0, 0, w, h, 0, 0, w, h);
  const f = frameOf(w, h);
  // the tinted stand-in picture, shown until the photo arrives
  g.save(); g.beginPath(); g.rect(f.x, f.y, f.w, f.h); g.clip(); g.translate(f.x, f.y);
  const pw = f.w, phh = f.h; const [a, b] = c.img.tint;
  const lg = g.createLinearGradient(0, 0, 0, phh); lg.addColorStop(0, a); lg.addColorStop(.62, mix(a, b, .62)); lg.addColorStop(1, b);
  g.fillStyle = lg; g.fillRect(0, 0, pw, phh);
  const rg = g.createRadialGradient(pw * .7, phh * 1.05, 0, pw * .7, phh * 1.05, phh * .9); rg.addColorStop(0, b); rg.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = rg; g.fillRect(0, 0, pw, phh);
  const hl = g.createRadialGradient(pw * .3, phh * .22, 0, pw * .3, phh * .22, pw * .7); hl.addColorStop(0, 'rgba(255,255,255,.5)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = hl; g.fillRect(0, 0, pw, phh);
  g.fillStyle = 'rgba(15,17,19,.22)'; g.beginPath(); g.ellipse(pw * .5, phh * .5, pw * .26, pw * .26, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3; g.beginPath(); g.ellipse(pw * .5, phh * .5, pw * .17, pw * .17, 0, 0, Math.PI * 2); g.stroke();
  g.font = `400 ${Math.round(w * .032)}px "Geist Variable", sans-serif`; g.fillStyle = 'rgba(255,255,255,.7)'; g.textBaseline = 'top';
  wrap(g, c.img.label, pw * .06, phh - w * .09, pw * .88, w * .042);
  g.restore(); innerShade(g, f);
  // the name in the bottom strip, written small like a note on a print
  const ty = f.y + f.h + f.b * .2;
  g.textBaseline = 'top'; g.fillStyle = INK; g.font = `600 ${Math.round(w * .066)}px "Anybody Variable", sans-serif`; g.fillText(c.name, f.x + 2, ty, f.w - 4);
  g.font = `500 ${Math.round(w * .036)}px "Geist Variable", sans-serif`; g.fillStyle = 'rgba(30,32,35,.62)'; g.fillText(c.sub, f.x + 2, ty + w * .085, f.w - 4);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function wrap(g: CanvasRenderingContext2D, s: string, x: number, y: number, mw: number, lh: number) {
  const words = s.split(' '); let line = ''; const lines: string[] = [];
  words.forEach((w) => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > mw) { lines.push(line); line = w; } else line = t; }); lines.push(line);
  lines.slice(-2).forEach((l, i, arr) => g.fillText(l, x, y - (arr.length - 1 - i) * lh));
}
function mix(a: string, b: string, t: number) { const ca = new THREE.Color(a), cb = new THREE.Color(b); return '#' + ca.lerp(cb, t).getHexString(); }

/* ---------- shaders ---------- */
// Cards behave like stiff paper, after 6G: the middle of each card is pushed along its normal by two curves, across and along the card,
// while the edges stay put. The amounts are shared by every card and follow the wheel and the spin (see the loop), so the cards cup as
// the spiral speeds up and flatten as it settles. Cards are unlit, like 6G's: a card turned edge-on darkens by up to 10%.
const cardVert = /* glsl */`
uniform float uAcross; uniform float uAlong; uniform float uTime; uniform float uFlutter; uniform float uH;
varying vec2 vUv; varying float vFace;
void main(){
  vUv = uv; vec3 p = position; vec2 q = uv * 2. - 1.;
  p.z -= ((1. - q.x * q.x) * uAcross + (1. - q.y * q.y) * uAlong) * uH / 2.09;
  p.z += sin(p.y * 4. + uTime * 3.) * .03 * uFlutter;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  mv.z -= mv.x * mv.x * .012; // the world curves away at the sides
  vec3 n = normalize(normalMatrix * vec3(0., 0., 1.)); vFace = abs(dot(n, normalize(-mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`;
const cardFrag = /* glsl */`
uniform sampler2D map; uniform float uDepth; uniform float uAlpha; uniform float uGlitch; uniform float uTime; uniform float uHover; uniform vec2 uAspect; uniform vec3 uBg;
varying vec2 vUv; varying float vFace;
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
  vec4 c = tap(uv);
  if (uGlitch > .001) { c.r = mix(c.r, tap(uv + vec2(.008 * uGlitch, 0.)).r, .5); c.b = mix(c.b, tap(uv - vec2(.008 * uGlitch, 0.)).b, .5); }
  vec2 q = abs(vUv - .5) * 2.; vec2 k = vec2(1. - .05 / uAspect.x, 1. - .05);
  vec2 d = max(q - k, 0.) / vec2(.05 / uAspect.x, .05); float m = 1. - step(1., length(d));
  if (m < .5) discard;
  c.rgb *= mix(.9, 1., vFace);
  c.rgb += uHover * .05;
  if (!gl_FrontFacing) c.rgb *= .45;
  // depth: cards at the back lose 15% of their colour, then fade 15% toward the background (no blur)
  float lum = dot(c.rgb, vec3(.2126, .7152, .0722));
  c.rgb = mix(c.rgb, vec3(lum), .15 * uDepth); c.rgb = mix(c.rgb, uBg, .15 * uDepth);
  gl_FragColor = vec4(c.rgb, uAlpha);
  #include <colorspace_fragment>
}`;
const postVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
// Lens pass: a slight wide-lens bulge, and 6G's light bands. In a band along the top and bottom edges the picture is widened sideways and
// stretched toward the edge, red a little more than green and blue a little less, so cards crossing an edge smear into coloured streaks.
// Outside the bands it is one plain read.
const postFrag = /* glsl */`
uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uK; uniform float uFlash; uniform float uBand;
varying vec2 vUv;
vec2 bandUv(vec2 uv, float d, bool top, float spread){
  float k = smoothstep(0., 1., 1. - d / uBand) * spread;
  float x = .5 + (uv.x - .5) / (1. + .3 * k);
  float dd = uBand - (uBand - d) / (1. + .9 * k);
  return vec2(x, top ? 1. - dd / uRes.y : dd / uRes.y);
}
void main(){
  vec2 d = vUv - .5; vec2 da = d * vec2(uRes.x / uRes.y, 1.); float r2 = dot(da, da);
  vec2 uv = .5 + d * (1. + uK * r2);
  float py = uv.y * uRes.y; bool top = py > uRes.y * .5; float de = top ? uRes.y - py : py;
  vec4 acc;
  if (de >= uBand) acc = texture2D(tDiffuse, uv);
  else {
    vec4 g = texture2D(tDiffuse, bandUv(uv, de, top, 1.));
    acc = vec4(texture2D(tDiffuse, bandUv(uv, de, top, 1.1)).r, g.g, texture2D(tDiffuse, bandUv(uv, de, top, .9)).b, g.a);
  }
  acc.rgb += uFlash; acc.a = max(acc.a, uFlash);
  gl_FragColor = acc;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/* ---------- light from the cards on the camera (after 6G) ----------
   A cube camera at the camera's centre sees only the cards. Its picture is laid over the camera's own lighting:
   a faint 4% wash on matte parts that grows toward the outline, a clearer reflection on smooth metal, and the passing photos in the lens glass. */
const CARD_LIGHT = /* glsl */`
{
  vec3 vdir = normalize(vViewPosition); float facing = clamp(dot(normal, vdir), 0., 1.);
  vec3 toViewer = normalize(cameraPosition - uCubePos);
  vec3 rM = inverseTransformDirection(reflect(-vdir, normalize(mix(vec3(0., 0., 1.), normal, .11))), viewMatrix);
  vec3 rG = inverseTransformDirection(reflect(-vdir, normal), viewMatrix);
  vec4 cM = textureLod(uCardCube, rM, 1.2) * smoothstep(.05, .35, dot(rM, toViewer));
  float glossy = metalnessFactor * smoothstep(.62, .2, roughnessFactor);
  float glass = (1. - metalnessFactor) * smoothstep(.3, .08, roughnessFactor);
  float lift = 1. - facing;
  outgoingLight += cM.rgb * .95 * cM.a * .04 * (1. + .35 * lift * lift) * (1. - max(glossy, glass));
  if (glossy + glass > .01) {
    vec4 cG = textureLod(uCardCube, rG, glass > glossy ? 2. : 1.);
    float fres = lift * lift * lift * lift;
    outgoingLight += cG.rgb * cG.a * (glossy * mix(.18, .8, fres) + glass * (mix(.15, .3, lift * lift * lift) + .008) * 2.2) * uCardLight;
  }
}
`;
/* ---------- the lens glass on the supplied .glb (Đạt, 2026-12-12: glossy black, not muted grey) ----------
   The model is one mesh with one texture atlas, so the front element has no material of its own. Its island in the atlas is the only
   green-tinted patch inside the box below (x 780-972, y 280-460 of 1024), so the shader finds it by that tint and makes it nearly black,
   smooth, non-metal and clear-coated: the room and the passing photos reflect in it, with no grey wash. */
const LENS_MASK = /* glsl */`
float lensGlass = 0.;
#ifdef USE_MAP
{
  vec2 lu = vMapUv; vec3 lc = texture2D(map, lu).rgb;
  float inBox = step(.762, lu.x) * step(lu.x, .95) * step(.273, lu.y) * step(lu.y, .45);
  lensGlass = inBox * smoothstep(.003, .009, lc.g - max(lc.r, lc.b));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0035, .0037, .0042), lensGlass);
}
#endif
`;
const LENS_SURFACE = /* glsl */`
roughnessFactor = mix(roughnessFactor, .045, lensGlass);
metalnessFactor = mix(metalnessFactor, 0., lensGlass);
`;
/* swaps the .glb's standard material for a physical one with the same maps, so the lens glass can carry a clear coat */
function lensGlassMaterial(mat: any) {
  const p = new THREE.MeshPhysicalMaterial();
  ['name', 'map', 'normalMap', 'normalMapType', 'normalScale', 'roughnessMap', 'metalnessMap', 'aoMap', 'aoMapIntensity', 'emissive', 'emissiveMap', 'emissiveIntensity', 'color', 'roughness', 'metalness', 'side', 'alphaTest', 'transparent', 'opacity', 'depthWrite', 'vertexColors', 'envMapIntensity']
    .forEach((k) => { const v = mat[k]; if (v === undefined || v === null) return; (p as any)[k] = v && v.isColor || v && v.isVector2 ? v.clone() : v; });
  p.clearcoat = 1; p.clearcoatRoughness = .03; p.specularIntensity = 1; p.ior = 1.6;
  p.userData.lensGlass = true; mat.dispose(); return p;
}
function cardLight(root: THREE.Object3D, U: Record<string, { value: any }>) {
  root.traverse((o: any) => {
    if (!o.isMesh) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => {
      if (!m.isMeshStandardMaterial) return;
      const lens = !!m.userData.lensGlass;
      m.onBeforeCompile = (sh: any) => {
        Object.assign(sh.uniforms, U);
        let f = sh.fragmentShader.replace('#include <opaque_fragment>', CARD_LIGHT + '#include <opaque_fragment>');
        if (lens) f = f.replace('#include <map_fragment>', '#include <map_fragment>\n' + LENS_MASK)
          .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + LENS_SURFACE)
          .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= lensGlass;');
        sh.fragmentShader = 'uniform samplerCube uCardCube; uniform vec3 uCubePos; uniform float uCardLight;\n' + f;
      };
      m.customProgramCacheKey = () => (lens ? 'cardlight-lens' : 'cardlight');
      m.needsUpdate = true;
    });
  });
}

/* ---------- the cursor cut (after 6G) ----------
   While the cursor moves over the camera it writes into a coarse field of 240 x 240 cells over the screen: which way it moved, and how fast.
   The camera is then drawn on its own and shown through that field: each cell shifts its pixels the way the cursor went and glows red with
   its speed. The brush leaves a plus-shaped gap through its middle, so a stroke reads as the camera cut into strips rather than smudged.
   Each cell fades by 0.83 a frame (about half a second to nothing). With no cut showing, the camera is drawn normally. */
const cutVert = /* glsl */`
uniform vec4 uBox; uniform float uZ;
void main(){ gl_Position = vec4(mix(uBox.xy, uBox.zw, uv), uZ, 1.); }`;
const cutFrag = /* glsl */`
uniform sampler2D tModel; uniform sampler2D tField; uniform vec2 uRes; uniform vec3 uC0; uniform vec3 uC1; uniform vec3 uC2; uniform float uWarp;
void main(){
  vec2 suv = gl_FragCoord.xy / uRes;
  vec2 o = vec2(.012);
  vec4 f = (texture2D(tField, suv) * 4.
    + (texture2D(tField, suv + vec2(o.x, 0.)) + texture2D(tField, suv - vec2(o.x, 0.)) + texture2D(tField, suv + vec2(0., o.y)) + texture2D(tField, suv - vec2(0., o.y))) * 2.
    + texture2D(tField, suv + o) + texture2D(tField, suv - o) + texture2D(tField, suv + vec2(o.x, -o.y)) + texture2D(tField, suv + vec2(-o.x, o.y))) / 16.;
  vec4 c = texture2D(tModel, suv + f.rg * uWarp);
  if (c.a < .002) discard;
  float sp = clamp(f.b, 0., .999);
  vec3 ramp = sp < .5 ? mix(uC0, uC1, sp * 2.) : mix(uC1, uC2, sp * 2. - 1.);
  float glow = clamp(pow(.05 / (1. - sp), 1.4), 0., 4.);
  c.rgb = min(c.rgb + ramp * sp * (1. + glow) * 5.5 * c.a, vec3(c.a));   // added and clamped, so fast strokes burn to solid red
  gl_FragColor = c;
}`;

/* ---------- how a supplied .glb sits in the scene: its longest side in scene units, an extra turn (x, y, z in radians) so its lens faces the visitor, and how strongly it reflects the room ---------- */
// The cursor cut on the camera (Đạt, 2026-12-11, after 6G). Set to false to switch it off; the camera still turns with the cursor.
const CURSOR_CUT = true;

// GROW: the camera's size against the first fitted version (Đạt: +25% on 2026-12-11, +20% more on 2026-12-12). The hit box, the card clearance
// and the cursor brush scale with it.
const GROW = 1.25 * 1.2;
// CARD_GROW: the floating photos' size against the polaroids as first built (Đạt, 2026-12-17: 30% bigger). It goes into each card's
// scale (c.s), so the drawn size, the paper bend and the clearance from the camera all grow together; the orbit and its spacing are unchanged.
const CARD_GROW = 1.3;
const MODEL = { size: 3.5 * GROW, turn: [0, 0, 0] as [number, number, number], shine: 1.15 };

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
export function createHero(canvas: HTMLCanvasElement, cards: HeroCard[], opts: { model?: string; onOpen(c: HeroCard, rect: DOMRect): void; onHover(c: HeroCard | null): void; onModel?(): void; step?(): void; accent: string }): HeroApi {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' }); }
  catch { document.documentElement.classList.add('no-webgl'); return { ok: false, ready: Promise.resolve(), intro() {}, setProgress() {}, setFilter() {}, setZeroG() {}, shutter() {}, destroy() {} }; }
  // Quality follows the site's frame monitor (perf.ts). Each step renders fewer pixels, with lighter edge smoothing (MSAA),
  // refreshes the cards' reflection in the camera less often (cube: every nth frame), and the lightest draws the 3D at 30 frames a second.
  // Pixels are set by a budget rather than a fixed ratio, so a big 4K or 5K screen does not render four times the work of a laptop.
  // (Đạt, 2026-12-15: lighter on weak graphics chips. The scene's post pass softens edges anyway, so 1.25x looks the same as 1.5x did.)
  const TIERS = [{ cap: 1.25, budget: 3.0e6, msaa: 4, cube: 2, half: false }, { cap: 1, budget: 1.8e6, msaa: 2, cube: 3, half: false }, { cap: .85, budget: 1.1e6, msaa: 0, cube: 4, half: true }];
  // a built-in laptop or phone graphics chip starts one step down, before a single slow frame is seen (the frame monitor can still go lower)
  if (weakGpu(renderer.getContext())) floorTier(1);
  let Q = TIERS[Math.min(2, perf.tier)];
  renderer.setClearColor(0x000000, 0); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 100); cam.position.set(0, 0, 17);
  const pmrem = new THREE.PMREMGenerator(renderer); const envTex = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environment = envTex;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(opts.accent), 3); rim.position.set(-6, -2, -4); scene.add(rim);
  // light from the cards: the two cards nearest the camera cast their own colour onto it as they pass (6G's cards tint the figure the same way)
  const spill = [0, 1].map(() => { const l = new THREE.PointLight(0xffffff, 0, 0, 2); scene.add(l); return { l, w: 0 }; });
  // ...and the cards seen from the camera's centre, for the reflections in its glass and chrome (6G: 128 px cube, one face a frame plus the one facing the viewer;
  // here 102 px, 20% smaller, Đạt 2026-12-17)
  const cubeRT = new THREE.WebGLCubeRenderTarget(perf.tier >= 2 ? 51 : 102, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const cubeCam = new THREE.CubeCamera(.1, 60, cubeRT); const faceCams = cubeCam.children as THREE.PerspectiveCamera[]; let cubeReady = false, face = 0, cubeTick = 0;
  const CU = { uCardCube: { value: cubeRT.texture }, uCubePos: { value: new THREE.Vector3() }, uCardLight: { value: 2 } };

  // centrepiece
  const rig = new THREE.Group(); scene.add(rig);
  // The camera. With a .glb set, the scene waits for it (fading it in when it arrives) and only falls back to the built-in stand-in if the file fails to load.
  let model: THREE.Object3D = new THREE.Group(); rig.add(model); let dead = false;
  // settles once the camera (or the stand-in) is in the scene with its shaders compiled: part of ready, so the welcome screen waits for it
  let modelIn = () => {}; const modelInP = new Promise<void>((r) => { let once = false; modelIn = () => { if (!once) { once = true; r(); opts.step?.(); } }; });
  const useStandIn = () => { modelIn(); rig.remove(model); model = buildCamera(new THREE.Color(opts.accent)); model.scale.setScalar(GROW / 1.25); cardLight(model, CU); rig.add(model); };
  if (!opts.model) useStandIn();
  // the model is packed (meshopt geometry, WebP textures: 343 KB instead of 1.4 MB), so the loader gets the small meshopt decoder
  else Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]).then(([{ GLTFLoader }, { MeshoptDecoder }]) => {
    // a slow or dropped download is retried twice (after 1.5 s and 4 s) before the stand-in is shown, so a busy network never swaps the real camera out
    let tries = 0;
    const failed = (e?: unknown) => { if (dead) return; if (++tries < 3) { console.warn('hero model retry', tries, e); setTimeout(load, tries === 1 ? 1500 : 4000); } else { console.error('hero model failed, using the stand-in', e); useStandIn(); heroModelDone(); } };
    const load = () => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(opts.model!, (gltf) => { try {
      const m = gltf.scene; const box = new THREE.Box3().setFromObject(m); const size = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
      m.position.sub(c); const s = MODEL.size / Math.max(size.x, size.y, size.z); const wrapG = new THREE.Group(); wrapG.add(m); wrapG.scale.setScalar(s);
      wrapG.rotation.set(MODEL.turn[0], MODEL.turn[1], MODEL.turn[2]);
      const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy()); const glassSwap = new Map<any, any>();
      m.traverse((o: any) => {
        if (!o.isMesh) return;
        // the meshes that use the atlas with the lens glass on it get the physical material (all of them share one material)
        if (o.material?.map && !Array.isArray(o.material)) o.material = glassSwap.get(o.material) || glassSwap.set(o.material, lensGlassMaterial(o.material)).get(o.material);
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((mat: any) => {
          // solid surfaces: no blending (it breaks depth sorting and the cursor cut), crisp textures at glancing angles
          if (!mat.alphaTest && mat.opacity === 1) { mat.transparent = false; mat.depthWrite = true; }
          mat.envMapIntensity = MODEL.shine;
          // the shell is closed, so its inside faces never show: drawing one side only saves shading every hidden face (about a fifth of the camera's cost)
          mat.side = THREE.FrontSide;
          ['map', 'normalMap', 'roughnessMap', 'metalnessMap'].forEach((k) => { if (mat[k]) mat[k].anisotropy = aniso; });
        });
      });
      cardLight(wrapG, CU);
      // its shaders are compiled first (in the background where the browser allows), so the frame it appears on does not stall
      const show = () => { modelIn(); if (dead) return; rig.remove(model); model = wrapG; rig.add(wrapG); if (!env.reduced) gsap.from(wrapG.scale, { x: s * .82, y: s * .82, z: s * .82, duration: 1.1, ease: 'expo.out' }); };
      (renderer as any).compileAsync ? renderer.compileAsync(wrapG, cam, scene).then(show, show) : show();
      heroModelDone();
    } catch (e) { console.error('hero model could not be set up', e); useStandIn(); heroModelDone(); } }, undefined, failed);
    load();
  }).catch((e) => { console.error('hero model loader failed', e); useStandIn(); heroModelDone(); });

  // cards
  type C = { d: HeroCard; mesh: THREE.Mesh; u: any; col: THREE.Color; a: number; h: number; y: number; r: number; s: number; tilt: number; pos: THREE.Vector3; vel: THREE.Vector3; spin: THREE.Vector3; focus: number; match: number; hover: number; born: number; rad: number; fade: number; fly: number };
  const list: C[] = [];
  const paintQ: (() => void)[] = [];   // card photos waiting to be painted, one per frame
  const cardsIn: Promise<void>[] = [];   // one per card: settles when its photo is painted and uploaded (or there is none)
  const n = cards.length;
  // shared by every card: the page colour far cards fade toward, and the two bend amounts (across and along the card)
  const SU = { uBg: { value: new THREE.Color() }, uAcross: { value: 0 }, uAlong: { value: 0 } };
  const readBg = () => { SU.uBg.value.setStyle(getComputedStyle(document.documentElement).getPropertyValue('--paper').trim() || '#ECEDEA'); };
  readBg(); const themeMo = new MutationObserver(() => [0, 400, 900].forEach((ms) => setTimeout(readBg, ms))); themeMo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  // each card's average colour, used to tint the camera when the card passes close to it: the stand-in's tint until the photo is in
  cards.forEach((d, i) => {
    const land = i % 4 !== 2;
    // a polaroid's proportions, about 15% bigger than the plain cards were
    const w = land ? 2.0 : 1.5, h = land ? 1.6 : 1.86;
    const key = `${d.id}|${land}`; let cached = cardCache.get(key);
    if (!cached) { const t0 = cardTexture(d, land ? CARD_PX : CARD_PX_S, land ? CARD_PX_S : CARD_PX_T); cached = { cv: t0.image as HTMLCanvasElement, col: new THREE.Color(mix(d.img.tint[0], d.img.tint[1], .55)), done: false }; t0.dispose(); cardCache.set(key, cached); }
    const tex = new THREE.CanvasTexture(cached.cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const col = cached.col.clone(); const entry = cached;
    // card photos come as AVIF where the browser has it (WebP otherwise), 480 wide (the photo inside a 512 card is 456 wide).
    // They are decoded off the main thread and painted into the cards one per frame (see paintQ in the loop), so each texture upload gets a frame of its own.
    let painted = () => {}; cardsIn.push(new Promise<void>((r) => (painted = () => { r(); opts.step?.(); })));
    const photo = photoOf(d.img); if (!photo || entry.done) painted(); else {
      const w = 480;
      (photo.hasAvif ? loadCardPhoto(photo.url(w, 'avif')) : Promise.resolve(null))
        .then((r) => r || loadCardPhoto(photo.url(w)))
        .then((r) => { if (!r) return painted(); if (dead) { r.bm.close(); return painted(); }
          // painted and sent to the graphics card in the same frame (initTexture), so the card's first draw with its photo has nothing left to upload
          paintQ.push(() => { if (!entry.done) { paintPhoto(tex, r.bm); entry.done = true; entry.col.copy(r.avg); } else tex.needsUpdate = true; col.copy(entry.col); r.bm.close(); renderer.initTexture(tex); painted(); }); }, () => painted());
    }
    const u = { map: { value: tex }, uDepth: { value: 0 }, uAlpha: { value: 1 }, uGlitch: { value: 0 }, uTime: { value: 0 }, uHover: { value: 0 }, uH: { value: h }, uFlutter: { value: 0 }, uAspect: { value: new THREE.Vector2(w / h, 1) }, ...SU };
    const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: cardVert, fragmentShader: cardFrag, transparent: true, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 20, 20), mat); mesh.userData.i = i;
    const golden = i * 2.39996;
    const c: C = { d, mesh, u, col, a: golden, h: (i + .5) / n, y: ((i + .5) / n) * 2 - 1, r: 1, s: (.82 + ((i * 7) % 5) * .09) * CARD_GROW, tilt: ((i * 13) % 7 - 3) * .06, pos: new THREE.Vector3(), vel: new THREE.Vector3(), spin: new THREE.Vector3(), focus: 0, match: 1, hover: 0, born: env.reduced ? 1 : 0, rad: .92 + .08 * ((i * .618034) % 1), fade: 1, fly: 0 };
    mesh.scale.setScalar(.001);
    scene.add(mesh); list.push(c);
  });

  // post pass (wide-lens bulge, light bands at the top and bottom edges)
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: Q.msaa });
  const post = new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uK: { value: -.05 }, uFlash: { value: 0 }, uBand: { value: 60 } }, vertexShader: postVert, fragmentShader: postFrag, depthTest: false, depthWrite: false });

  // the cursor cut: the camera drawn alone, a field the cursor writes into, and a flat card at the camera's depth that shows one through the other
  const CUT_ON = CURSOR_CUT && !env.reduced && env.finePointer;
  const modelRT = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: Q.msaa });
  const G = 240; const field = new Float32Array(G * G * 4);
  const fieldTex = new THREE.DataTexture(field, G, G, THREE.RGBAFormat, THREE.FloatType); fieldTex.magFilter = fieldTex.minFilter = THREE.NearestFilter; fieldTex.needsUpdate = true;
  const red = new THREE.Color(opts.accent);
  const cutMat = new THREE.ShaderMaterial({
    uniforms: { tModel: { value: modelRT.texture }, tField: { value: fieldTex }, uRes: { value: new THREE.Vector2(1, 1) }, uBox: { value: new THREE.Vector4(-1, -1, 1, 1) }, uZ: { value: 0 }, uWarp: { value: .3 },
      uC0: { value: red.clone().offsetHSL(.012, 0, .1) }, uC1: { value: red.clone() }, uC2: { value: red.clone().offsetHSL(-.01, .05, -.08) } },
    vertexShader: cutVert, fragmentShader: cutFrag, depthTest: true, depthWrite: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const cutQuad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cutMat); cutQuad.frustumCulled = false; cutQuad.renderOrder = -1000; cutQuad.visible = false; scene.add(cutQuad);
  // the field's live area (a box of cells), its strongest value, and whether the cut is showing
  let fx0 = G, fx1 = -1, fy0 = G, fy1 = -1, cutOn = false;
  const stamp = (cx: number, cy: number, vx: number, vy: number, t: number) => {
    const R = G * .03 * Math.sqrt(GROW / 1.25); const sp = Math.hypot(vx, vy); if (sp < 1e-5) return;
    const force = Math.pow(sp * 101, .9); const nx = vx / sp, ny = vy / sp;
    const dx = Math.sign(nx) * Math.pow(Math.abs(nx), .9), dy = Math.sign(ny) * Math.pow(Math.abs(ny), .9);
    const p0 = .21 * force * t * .83;
    const i0 = Math.max(0, Math.floor(cx - R)), i1 = Math.min(G - 1, Math.ceil(cx + R)), j0 = Math.max(0, Math.floor(cy - R)), j1 = Math.min(G - 1, Math.ceil(cy + R));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const ox = (i + .5 - cx) / R, oy = (j + .5 - cy) / R; const r = Math.hypot(ox, oy); if (r >= 1) continue;
      // a plus-shaped gap through the middle of the brush, filled back only along the diagonals: the stroke comes out in strips
      const gap = Math.abs(ox) <= .1 || Math.abs(oy) <= .1; const diag = Math.max(1 - Math.abs(ox + oy) / Math.SQRT2, 1 - Math.abs(ox - oy) / Math.SQRT2) >= .92;
      if (gap && !diag) continue;
      const p = p0 * Math.pow(1 - r, 2.6) * 2; const o = (j * G + i) * 4;
      field[o] += -dx * p; field[o + 1] += dy * p; field[o + 2] = Math.min(1, field[o + 2] + p);
    }
    fx0 = Math.min(fx0, i0); fx1 = Math.max(fx1, i1); fy0 = Math.min(fy0, j0); fy1 = Math.max(fy1, j1); cutOn = true;
  };
  const decayField = (t: number) => {
    const f = Math.pow(.83, t); let mx = 0;
    for (let j = fy0; j <= fy1; j++) for (let i = fx0; i <= fx1; i++) { const o = (j * G + i) * 4; field[o] *= f; field[o + 1] *= f; const b = (field[o + 2] *= f); if (b > mx) mx = b; }
    // three uploads each range as one row, so the live box goes up row by row
    for (let j = fy0; j <= fy1; j++) { if (mx < .001) field.fill(0, (j * G + fx0) * 4, (j * G + fx1 + 1) * 4); fieldTex.addUpdateRange((j * G + fx0) * 4, (fx1 - fx0 + 1) * 4); }
    fieldTex.needsUpdate = true;
    if (mx < .001) { cutOn = false; fx0 = fy0 = G; fx1 = fy1 = -1; }
  };
  // the camera's box on screen (-1..1), from its bounding box
  const mBox = new THREE.Box3(); const corner = new THREE.Vector3(); const sbox = { x0: 0, y0: 0, x1: 0, y1: 0 };
  const screenBox = () => {
    mBox.setFromObject(model); if (mBox.isEmpty()) return false;
    sbox.x0 = sbox.y0 = 1e9; sbox.x1 = sbox.y1 = -1e9;
    for (let q = 0; q < 8; q++) { corner.set(q & 1 ? mBox.max.x : mBox.min.x, q & 2 ? mBox.max.y : mBox.min.y, q & 4 ? mBox.max.z : mBox.min.z).project(cam); sbox.x0 = Math.min(sbox.x0, corner.x); sbox.x1 = Math.max(sbox.x1, corner.x); sbox.y0 = Math.min(sbox.y0, corner.y); sbox.y1 = Math.max(sbox.y1, corner.y); }
    return true;
  };
  const postScene = new THREE.Scene(); const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));

  // state
  let W = 1, H = 1, visW = 10, visH = 6, running = true, visible = true, progress = 0, filter = 'All', zeroG = false;
  // vortex: idle spin, slows on hover, follows the cursor while dragged, coasts with inertia after release
  // The cards sit on a fixed lattice wrapped around the orbit: equal steps of distance along the ellipse and equal steps of height.
  // The whole lattice turns and climbs as one piece, so the gap between neighbours stays the same; a card that leaves the top comes back in at the bottom.
  const BASE = env.reduced ? 0 : .154;   // turn speed, radians a second
  const RISE = env.reduced ? 0 : .34;    // climb speed, world units a second
  const SLOT = (Math.PI * 2) / Math.max(1, n);   // one card step along the spiral, in radians of turn
  const MAXV = 4.5;   // top speed of the spiral, in card steps a second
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
  let overModel = false; const lastNdc = new THREE.Vector2(-9, -9); const sp = { x: 0, y: 0 };
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2(-9, -9); let pointerIn = false;

  let cpl = { left: 0, top: 0, width: 1, height: 1 };   // where the canvas sits, measured on resize, so pointer events never measure the page
  const resize = () => {
    const r = canvas.getBoundingClientRect(); cpl = place(canvas); W = Math.max(1, r.width); H = Math.max(1, r.height);
    const dpr = Math.max(.6, Math.min(devicePixelRatio || 1, Q.cap, Math.sqrt(Q.budget / (W * H)))); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    // on sharp screens the pixels are already small, so two samples smooth edges as well as four did; that halves the memory the scene is drawn into
    const msaa = Q.msaa === 4 && dpr >= 1.2 ? 2 : Q.msaa; if (rt.samples !== msaa) { rt.samples = msaa; rt.dispose(); modelRT.samples = msaa; modelRT.dispose(); }
    // The camera picture for the cursor cut is always full size: while the pointer moves over the camera, the whole camera is shown
    // from this picture, not only the strips, so a smaller one made it look soft until the pointer stopped (Đạt, 2026-12-15).
    rt.setSize(Math.floor(W * dpr), Math.floor(H * dpr)); modelRT.setSize(Math.floor(W * dpr), Math.floor(H * dpr)); post.uniforms.uRes.value.set(W, H);
    cutMat.uniforms.uRes.value.set(Math.floor(W * dpr), Math.floor(H * dpr)); post.uniforms.uBand.value = clamp(.065 * H, 44, 76) * 1.2;
    cam.aspect = W / H; cam.updateProjectionMatrix();
    visH = 2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.z; visW = visH * cam.aspect;
    const sc = clamp(W / 1400, .62, 1.1); rig.scale.setScalar(sc * (W < 768 ? 1.05 : 1));
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize(); layout();
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(canvas);
  const offTier = onTier((t) => {
    const nq = TIERS[Math.min(2, t)]; if (nq === Q) return; Q = nq;
    resize();
  });
  const onVis = () => (running = !document.hidden); document.addEventListener('visibilitychange', onVis);

  // pointer
  const local = (e: PointerEvent) => { const r = spot(cpl); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
  // pointer angle around the vortex centre, in the squashed ellipse the cards travel on
  const angleOf = (e: PointerEvent) => { const r = spot(cpl); const dx = (e.clientX - r.left - r.width / 2) / (r.width * .5); const dy = -(e.clientY - r.top - r.height / 2) / (r.height * .38); return { a: Math.atan2(dy, dx), d: Math.hypot(dx, dy) }; };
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
  // The mouse wheel drives the spiral as on 6G (speeds in card steps a second): a capped push that dies away, a direct carry of the distance
  // the page would have scrolled, idle motion switched off for 0.4 s after the last notch, and the bend the cards pick up from it.
  let boost = 0, carry = 0, wheelAt = -9, bendLeft = 0, bendSpin = 0;
  const onWheel = (e: WheelEvent) => {
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    boost = clamp(boost + clamp(dy, -120, 120) * .012 * .45, -6.3, 6.3);
    carry += dy * .00105 * visH; wheelAt = performance.now();
    bendLeft -= dy * .005; bendSpin = clamp(bendSpin + dy * .004, -2, 2);
  };
  canvas.addEventListener('wheel', onWheel, { passive: true });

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
  const proxy = new THREE.Mesh(new THREE.BoxGeometry(3.52 * GROW, 2.48 * GROW, 2 * GROW), new THREE.MeshBasicMaterial({ visible: false })); rig.add(proxy);
  // Keeps a card clear of the camera: inside a cylinder around it (as wide as the camera's farthest corner, plus the card's own depth
  // when it turns), the card is moved straight out from the middle, smoothly, by just enough. Only where the card and camera overlap in height.
  const pushOut = (p: THREE.Vector3, cs: number) => {
    const sc = rig.scale.x; const dx = p.x, dz = p.z - rig.position.z; const d = Math.hypot(dx, dz) || 1e-4;
    const need = 2.08 * GROW * sc + .45 * cs + .25;
    if (d >= need) return;
    const hc = 1.28 * GROW * sc + .15, hh = .95 * cs; const dy = Math.abs(p.y - rig.position.y);
    const v = 1 - smooth(hc + hh - .35, hc + hh + .15, dy); if (v <= 0) return;
    const nd = d + (need - d) * v; p.x = (dx / d) * nd; p.z = rig.position.z + (dz / d) * nd;
  };
  const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  let frame = 0, overNow = false;
  // test hook (?heroDebug): card and camera positions, used to check spacing and clearance from a script
  if (location.search.includes('heroDebug')) (window as any).__hero = () => ({ rig: { y: rig.position.y, z: rig.position.z, s: rig.scale.x }, cards: list.map((c) => ({ x: c.pos.x, y: c.pos.y, z: c.pos.z, cs: c.s * c.born, a: c.a, h: c.h })) });
  let last = performance.now(), time = 0;
  let odd = false;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    // lightest step: every other frame is skipped (the next one moves twice as far), so a weak chip draws a steady 30 instead of a ragged 40
    if (Q.half && (odd = !odd)) return;
    const now = performance.now(); const dt = Math.min(.05, (now - last) / 1000); last = now;
    // nothing is drawn while the tab is hidden, the hero is scrolled away, or a window covers it
    if (!running || !visible || perf.covered) return;
    paintQ.shift()?.();
    time += dt; frame++;
    const k = (x: number) => 1 - Math.exp(-dt * x);

    const t60 = dt * 60;
    slow += ((hovered && !drag ? .12 : 1) - slow) * k(2.6);
    const wheeling = now - wheelAt < 400;
    if (drag) spinV += (clamp(dragDelta / Math.max(dt, .004), -9, 9) - spinV) * k(9);
    else spinV += ((wheeling ? 0 : BASE) - spinV) * k(wheeling ? 6 : .6);
    // a speed limit for the whole spiral, so a hard flick or a fast wheel can never outrun the eye (cards strobing into clumps)
    spinV = clamp(spinV, -MAXV * SLOT, MAXV * SLOT); boost = clamp(boost, -MAXV, MAXV);
    // a drag bends the cards like the wheel does
    if (drag && dragDelta) { const slots = dragDelta / SLOT; bendLeft -= slots * .55; bendSpin = clamp(bendSpin + slots * .44, -2, 2); }
    dragDelta = 0;
    boost *= Math.exp(-dt * 1.4);
    const carried = carry * k(6.32); carry -= carried;
    // motion this frame, in card steps: spin (idle, drag) plus the wheel's push and carry
    // capped per second and per frame (a long frame after a stall does not jump the cards either); motion past the cap is dropped
    const steps = clamp(((spinV / SLOT) * slow + boost) * dt + carried, -MAXV * Math.min(dt, 1 / 30), MAXV * Math.min(dt, 1 / 30));
    const step = steps * SLOT; const speed = steps / Math.max(dt, .004) * SLOT;
    // the bend: the carry of each notch flexes the cards along their length, the spin cups them across, both relax on their own
    const bStep = bendLeft * (1 - Math.pow(.9, t60)); bendLeft -= bStep; bendSpin *= Math.pow(.92, t60);
    SU.uAcross.value += (clamp(bendSpin * .1, -.25, .25) - SU.uAcross.value) * (1 - Math.pow(.92, t60));
    SU.uAlong.value += (clamp(bStep / Math.max(t60, .01) * 8, -.15, .15) - SU.uAlong.value) * (1 - Math.pow(.88, t60));

    // pointer in world on z=0 plane
    ray.setFromCamera(ndc, cam); const hasP = pointerIn && ray.ray.intersectPlane(zPlane, pw);

    // hover
    let nh: C | null = hovered;
    if (!pointerIn || drag) nh = null; else if (frame % 2 === 0) { const hit = ray.intersectObjects(meshes, false)[0]; nh = hit ? list[hit.object.userData.i] : null; }
    if (nh !== hovered) { if (nh) glitch(nh, .45); hovered = nh; opts.onHover(nh ? nh.d : null); canvas.classList.toggle('is-hover', !!nh); }

    const { small, Rx, Rz, k: orbK } = orbit(); if (Math.abs(Rz / Rx - arcQ) > 1e-4) buildArc(Rz / Rx);
    const Hr = loopH(); const rise = (steps * (.34 / .154) * SLOT) / Hr;   // the spiral climbs as it turns, like a screw
    const spread = 1 + progress * 1.6;
    list.forEach((c, i) => {
      const match = filter === 'All' || c.d.kind === filter ? 1 : 0; c.match += (match - c.match) * k(4);
      // every card turns and climbs by the same amount, so they keep their distance from one another
      c.a += step; c.h += rise;
      let snap = false;
      if (c.h >= 1) { c.h -= 1; snap = true; } else if (c.h < 0) { c.h += 1; snap = true; }
      const a = angAt(c.a), R = c.rad;
      // the intro grows the ring out from near the camera (the push-out below keeps cards outside the camera itself)
      const rr = (c.match > .5 ? 1 : 1.25) * spread * (.78 + c.match * .22) * R * orbK * (.55 + .45 * Math.min(1.2, c.born));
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
        // Each card sits exactly on its lattice point. Chasing the point instead (as before) made fast cards cut across the ring
        // toward the middle, bunch up and pass through the camera. Only after zero gravity do cards glide back to their places.
        if (c.fly > 0 && !snap) { c.pos.lerp(tmp, k(5)); c.fly = Math.max(0, c.fly - dt * .9); } else c.pos.copy(tmp);
        pushOut(c.pos, c.s * c.born * (small ? .62 : 1));
        const ry = Math.atan2(c.pos.x, 17 - c.pos.z) * .9 + Math.sin(a) * .35;
        c.mesh.rotation.y += (ry - c.mesh.rotation.y) * k(4);
        c.mesh.rotation.x += (-c.pos.y * .04 - c.mesh.rotation.x) * k(4);
        c.mesh.rotation.z += (c.tilt + Math.cos(a) * .3 * Math.sign(spinV || 1) - c.mesh.rotation.z) * k(4);
      }
      c.mesh.position.copy(c.pos);
      c.hover += ((hovered === c ? 1 : 0) - c.hover) * k(10);
      tmp.copy(c.pos).project(cam);
      const back = zeroG ? 0 : clamp(-c.pos.z / (Rz * .9), 0, 1);   // cards on the far side sink into the haze, so the near ring reads cleanly
      c.u.uAlpha.value = clamp(clamp((Math.min(c.h, 1 - c.h) * Hr) / .4, 0, 1) * (1 - back * back * .6) * c.born * (.2 + c.match * .8) * (1 - progress * .9), 0, 1);
      c.u.uHover.value = c.hover; c.u.uFlutter.value = c.hover; c.u.uTime.value = time;
      c.u.uDepth.value = back * (1 - c.hover);
      const sc = c.s * c.born * (.5 + .5 * c.fade) * (.55 + .45 * R) * (1 + c.hover * .14) * (small ? .62 : 1);
      c.mesh.scale.setScalar(Math.max(.001, sc));
      c.mesh.renderOrder = Math.round(c.pos.z * 10);
    });

    // centrepiece follows the pointer on a spring, floats when idle
    // rotation: a slow idle sway, plus a share that follows where the cursor is
    sp.x += ((pointerIn ? ndc.x : 0) - sp.x) * k(14); sp.y += ((pointerIn ? ndc.y : 0) - sp.y) * k(14);   // near-instant; the spring below gives the weight
    const tx = -.38 + Math.sin(time * .32) * .22 + sp.x * .75 + progress * 1.4;
    const ty = Math.sin(time * .5) * .06 - sp.y * .38 + progress * .4;
    if (frame % 2 === 0) overNow = pointerIn && ray.intersectObject(proxy, false).length > 0;
    const over = !env.reduced && pointerIn && !nh && !drag && overNow;
    if (over && !overModel) opts.onModel?.();
    overModel = over;
    rot.vy += (tx - rot.y) * 26 * dt - rot.vy * 6.5 * dt; rot.vx += (ty - rot.x) * 26 * dt - rot.vx * 6.5 * dt;
    rot.y += rot.vy * dt; rot.x += rot.vx * dt;
    rig.rotation.set(rot.x, rot.y, Math.sin(time * .4) * .03);
    rig.position.y = (env.reduced ? 0 : Math.sin(time * .8) * .14) - progress * 2.2;
    rig.position.z = progress * 3;
    camP.x += ((pointerIn ? ndc.x * .9 : 0) - camP.x) * k(7); camP.y += ((pointerIn ? ndc.y * .5 : 0) - camP.y) * k(7);
    cam.position.x = camP.x; cam.position.y = camP.y; cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld(); void speed;
    // card light on the camera: rank cards by how close and how visible they are, the two best lend their colour
    let b0: C | null = null, b1: C | null = null, w0 = 0, w1 = 0;
    for (const c of list) {
      const dz = c.pos.z - rig.position.z; const d = Math.hypot(c.pos.x, c.pos.y - rig.position.y, dz);
      const w = c.u.uAlpha.value * clamp(1 - d / (4.16 * GROW), 0, 1) * (dz > -1.2 ? 1 : .3);
      if (w > w0) { b1 = b0; w1 = w0; b0 = c; w0 = w; } else if (w > w1) { b1 = c; w1 = w; }
    }
    for (let j = 0; j < 2; j++) {   // a plain loop: no little arrays made sixty times a second
      const c = j ? b1 : b0, w = j ? w1 : w0, s = spill[j]; s.w += (w - s.w) * k(5);
      if (c) { s.l.position.lerp(c.pos, k(8)); s.l.color.lerp(c.col, k(5)); }
      s.l.intensity = s.w * s.w * 14;
    }

    // the cursor cut: while the pointer moves over the camera's box (grown a little), two stamps a frame along its path
    const hasBox = CUT_ON && (pointerIn || cutOn) && screenBox();
    if (hasBox) {
      const px = ndc.x + 1, py = ndc.y + 1; const lx = lastNdc.x + 1, ly = lastNdc.y + 1;
      const inBox = px > sbox.x0 + 1 - .2 && px < sbox.x1 + 1 + .2 && py > sbox.y0 + 1 - .2 && py < sbox.y1 + 1 + .2;
      if (pointerIn && lastNdc.x > -8 && inBox && !drag && (px !== lx || py !== ly)) {
        const vx = (px - lx) / t60, vy = (py - ly) / t60;
        stamp(((lx + px) / 2) / 2 * G, ((ly + py) / 2) / 2 * G, vx, vy, t60 / 2); stamp(px / 2 * G, py / 2 * G, vx, vy, t60 / 2);
      }
    }
    lastNdc.copy(pointerIn ? ndc : lastNdc.set(-9, -9));
    if (cutOn) decayField(t60);

    // the cards as the camera sees them, for its reflections: the face toward the viewer every frame, one other face in turn
    rig.updateMatrixWorld(); cubeCam.position.setFromMatrixPosition(rig.matrixWorld); CU.uCubePos.value.copy(cubeCam.position);
    const modelWas = model.visible; model.visible = false; cutQuad.visible = false;
    if (!cubeReady) { cubeCam.update(renderer, scene); cubeReady = true; }
    else {
      // every other frame (every third or fourth on lighter steps): the reflection trails the cards by a frame or two, which cannot be seen
      if ((cubeTick = (cubeTick + 1) % Q.cube) === 0) {
        cubeCam.updateMatrixWorld(true); face = (face + 1) % 5; const other = face >= 4 ? 5 : face;
        cubeRT.texture.mipmapsAutoUpdate = false; renderer.setRenderTarget(cubeRT, 4); renderer.render(scene, faceCams[4]);
        cubeRT.texture.mipmapsAutoUpdate = true; renderer.setRenderTarget(cubeRT, other); renderer.render(scene, faceCams[other]);
      }
    }
    model.visible = modelWas;

    if (cutOn && hasBox) {
      // the camera alone into its own picture, then the scene with that picture shown through the field at the camera's depth
      list.forEach((c) => (c.mesh.visible = false)); renderer.setRenderTarget(modelRT); renderer.clear(); renderer.render(scene, cam);
      list.forEach((c) => (c.mesh.visible = true)); model.visible = false;
      const g = .2; cutMat.uniforms.uBox.value.set(sbox.x0 - g, sbox.y0 - g, sbox.x1 + g, sbox.y1 + g);
      corner.setFromMatrixPosition(rig.matrixWorld).project(cam); cutMat.uniforms.uZ.value = corner.z;
      cutMat.uniforms.uWarp.value = .3 * Math.max(sbox.x1 - sbox.x0, sbox.y1 - sbox.y0) * .5;
      cutQuad.visible = true;
    }
    renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam);
    model.visible = true; cutQuad.visible = false;
    renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
  };
  let raf = requestAnimationFrame(loop);
  // Ready once everything the scene will ever show is in: the camera model compiled and placed, every card photo painted and on the
  // graphics card, and the cursor-cut shader compiled too (it is otherwise first compiled on the first hover, a visible hitch).
  // Then two frames are drawn with all of it, so nothing is uploaded or compiled for the first time after the welcome screen lifts.
  const twoFrames = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  const ready = Promise.all([modelInP, ...cardsIn]).then(async () => {
    if (dead) return;
    const was = cutQuad.visible; cutQuad.visible = CUT_ON;
    // (compileAsync gathers the materials at once, so the cut card is put back straight away, before the frame loop sees it)
    // It is compiled for the target it is really drawn into (rt): three.js keys a shader by its output colour space, so compiling it for
    // the screen would leave the real one to compile on first hover. The cursor field texture goes up now too.
    let job: Promise<unknown> = Promise.resolve(); const prevRT = renderer.getRenderTarget(); renderer.setRenderTarget(rt);
    try { job = (renderer as any).compileAsync ? renderer.compileAsync(scene, cam) : (renderer.compile(scene, cam), job); renderer.initTexture(fieldTex); } catch { /* compiled on first use instead */ }
    // and the picture the cut is drawn from gets its graphics memory now, not on the first hover
    if (CUT_ON) { renderer.setRenderTarget(modelRT); renderer.clear(); }
    renderer.setRenderTarget(prevRT); cutQuad.visible = was; await job.catch(() => {}); opts.step?.();
    await twoFrames();
  });

  const api: HeroApi = {
    ok: true, ready,
    intro() {
      if (env.reduced) { list.forEach((c) => (c.born = 1)); return; }
      rig.scale.multiplyScalar(1); const s0 = rig.scale.x;
      gsap.fromTo(rig.scale, { x: s0 * .4, y: s0 * .4, z: s0 * .4 }, { x: s0, y: s0, z: s0, duration: 1.8, ease: 'expo.out' });
      gsap.fromTo(rot, { y: -3.2 }, { y: -.45, duration: 2, ease: 'expo.out' });
      list.forEach((c, i) => { gsap.to(c, { born: 1, duration: .8, ease: 'back.out(1.3)', delay: .1 + i * .025 }); });
      spinV = 2.4;
    },
    setProgress(p) { progress = p; },
    setFilter(kf) { filter = kf; list.forEach((c) => glitch(c)); spinV += .9; },
    setZeroG(v) {
      if (zeroG && !v) list.forEach((c) => (c.fly = 1));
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
      dead = true; cancelAnimationFrame(raf); cubeRT.dispose(); modelRT.dispose(); fieldTex.dispose(); ro.disconnect(); io.disconnect(); offTier(); document.removeEventListener('visibilitychange', onVis);
      removeEventListener('pointerup', onUp); removeEventListener('pointermove', onDragMove); canvas.removeEventListener('wheel', onWheel); themeMo.disconnect();
      scene.traverse((o: any) => { o.geometry?.dispose?.(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => { m.map?.dispose?.(); m.uniforms?.map?.value?.dispose?.(); m.dispose(); }); } });
      rt.dispose(); envTex.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
  return api;
}
