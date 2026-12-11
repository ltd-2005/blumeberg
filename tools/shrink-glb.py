#!/usr/bin/env python3
"""Make a .glb lighter for the hero without changing how it looks.

usage:  python3 tools/shrink-glb.py <in.glb> <out.glb> [texture size, default 1024]

What it does:
- re-encodes the embedded PNG textures as JPEG (colour at quality 88, surface maps at 92)
- marks materials whose texture is almost fully opaque as OPAQUE, so the model sorts and dithers correctly
- drops the TANGENT data (three.js works it out on the graphics chip)
Geometry, UVs, normals, names and the licence note are kept as they are.

Needs Pillow:  pip install pillow
"""
import io, json, struct, sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
SIZE = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
data = open(src, 'rb').read()
assert data[:4] == b'glTF', 'not a .glb file'
off = 12; g = None; binc = b''
while off < len(data):
    ln, typ = struct.unpack('<I4s', data[off:off + 8]); chunk = data[off + 8: off + 8 + ln]; off += 8 + ln
    if typ == b'JSON': g = json.loads(chunk)
    elif typ.startswith(b'BIN'): binc = chunk

views = g.get('bufferViews', []); accs = g.get('accessors', [])
blob = [binc[v.get('byteOffset', 0): v.get('byteOffset', 0) + v['byteLength']] for v in views]

# which texture plays which part
role = {}
for m in g.get('materials', []):
    pbr = m.get('pbrMetallicRoughness', {})
    for key, holder in (('baseColorTexture', pbr), ('metallicRoughnessTexture', pbr), ('normalTexture', m), ('occlusionTexture', m), ('emissiveTexture', m)):
        if key in holder:
            role[g['textures'][holder[key]['index']]['source']] = key

opaque_img = {}
for i, im in enumerate(g.get('images', [])):
    if 'bufferView' not in im: continue
    pic = Image.open(io.BytesIO(blob[im['bufferView']]))
    if pic.mode in ('RGBA', 'LA'):
        h = pic.split()[-1].histogram(); opaque_img[i] = h[255] / sum(h) > .99
    else:
        opaque_img[i] = True
    if not opaque_img[i]:
        continue      # real see-through parts: leave this image as it is
    pic = pic.convert('RGB')
    if max(pic.size) > SIZE: pic = pic.resize((SIZE, SIZE * pic.height // pic.width), Image.LANCZOS)
    buf = io.BytesIO(); pic.save(buf, 'JPEG', quality=88 if role.get(i) in ('baseColorTexture', 'emissiveTexture') else 92, optimize=True, subsampling=0 if role.get(i) == 'normalTexture' else 2)
    before = len(blob[im['bufferView']]); blob[im['bufferView']] = buf.getvalue(); im['mimeType'] = 'image/jpeg'
    print(f"texture {i} ({role.get(i, 'unused')}): {before // 1024} KB -> {len(buf.getvalue()) // 1024} KB")

for m in g.get('materials', []):
    pbr = m.get('pbrMetallicRoughness', {})
    if m.get('alphaMode') == 'BLEND' and 'baseColorTexture' in pbr and opaque_img.get(g['textures'][pbr['baseColorTexture']['index']]['source']) and (pbr.get('baseColorFactor') or [1, 1, 1, 1])[3] >= .99:
        m.pop('alphaMode'); print('material', repr(m.get('name')), 'set to opaque')

# drop tangents
tan = set()
for me in g.get('meshes', []):
    for p in me['primitives']:
        if 'TANGENT' in p['attributes']: tan.add(p['attributes'].pop('TANGENT'))
used_acc = set()
for me in g.get('meshes', []):
    for p in me['primitives']:
        used_acc |= set(p['attributes'].values())
        if 'indices' in p: used_acc.add(p['indices'])
        for t in p.get('targets', []): used_acc |= set(t.values())
for a in g.get('animations', []):
    for s in a['samplers']: used_acc |= {s['input'], s['output']}
for s in g.get('skins', []):
    if 'inverseBindMatrices' in s: used_acc.add(s['inverseBindMatrices'])
keep_acc = [i for i in range(len(accs)) if i in used_acc]
amap = {o: n for n, o in enumerate(keep_acc)}
for me in g.get('meshes', []):
    for p in me['primitives']:
        p['attributes'] = {k: amap[v] for k, v in p['attributes'].items()}
        if 'indices' in p: p['indices'] = amap[p['indices']]
        for t in p.get('targets', []):
            for k in t: t[k] = amap[t[k]]
for a in g.get('animations', []):
    for s in a['samplers']: s['input'], s['output'] = amap[s['input']], amap[s['output']]
for s in g.get('skins', []):
    if 'inverseBindMatrices' in s: s['inverseBindMatrices'] = amap[s['inverseBindMatrices']]
g['accessors'] = [accs[i] for i in keep_acc]
used_view = {a['bufferView'] for a in g['accessors'] if 'bufferView' in a} | {im['bufferView'] for im in g.get('images', []) if 'bufferView' in im}
keep_view = [i for i in range(len(views)) if i in used_view]
vmap = {o: n for n, o in enumerate(keep_view)}
for a in g['accessors']:
    if 'bufferView' in a: a['bufferView'] = vmap[a['bufferView']]
for im in g.get('images', []):
    if 'bufferView' in im: im['bufferView'] = vmap[im['bufferView']]
out = bytearray(); new_views = []
for i in keep_view:
    while len(out) % 4: out.append(0)
    v = dict(views[i]); v['byteOffset'] = len(out); v['byteLength'] = len(blob[i]); v['buffer'] = 0
    if any(im.get('bufferView') == vmap[i] for im in g.get('images', [])): v.pop('byteStride', None); v.pop('target', None)
    out += blob[i]; new_views.append(v)
while len(out) % 4: out.append(0)
g['bufferViews'] = new_views; g['buffers'] = [{'byteLength': len(out)}]
if tan: print(f'dropped tangent data from {len(tan)} mesh part(s)')
js = json.dumps(g, separators=(',', ':')).encode()
while len(js) % 4: js += b' '
total = 12 + 8 + len(js) + 8 + len(out)
open(dst, 'wb').write(struct.pack('<4sII', b'glTF', 2, total) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(out), b'BIN\x00') + bytes(out))
print(f'{len(data) // 1024} KB -> {total // 1024} KB  ({dst})')
