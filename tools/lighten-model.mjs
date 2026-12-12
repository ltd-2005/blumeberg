// Lighter camera textures (Đạt, 2026-12-12): colour map stays 1024 at WebP 80; the normal and metal/roughness maps go to 512 at 85.
// 557 KB -> 343 KB, the same look at the size the camera is drawn (the lens-glass mask in hero3d.ts uses UVs, so it still finds the lens).
// Run after tools/pack-model.sh:  npm i --no-save @gltf-transform/core@4 @gltf-transform/extensions@4 meshoptimizer sharp
//                                  node tools/lighten-model.mjs public/models/canon-at-1.glb public/models/canon-at-1.glb 1024 80 512 85
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
const [i, o, bs, bq, os, oq] = process.argv.slice(2);
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read(i);
const mat = doc.getRoot().listMaterials()[0];
const jobs = [[mat.getBaseColorTexture(), +bs, +bq], [mat.getNormalTexture(), +os, +oq], [mat.getMetallicRoughnessTexture(), +os, +oq]];
for (const [t, size, q] of jobs) {
  const out = await sharp(Buffer.from(t.getImage())).resize(size, size, { kernel: 'lanczos3' }).webp({ quality: q, effort: 6 }).toBuffer();
  console.log(t.getImage().byteLength, '->', out.byteLength); t.setImage(new Uint8Array(out)).setMimeType('image/webp');
}
await io.write(o, doc);
