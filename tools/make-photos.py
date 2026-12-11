#!/usr/bin/env python3
"""Turn finished photos into the files the site loads.

usage:  python3 tools/make-photos.py <folder with your photos> [--force]

Name each photo by its number in IMAGE-PROMPTS.md, for example 07.png or 07-contax-t2.jpg.
For every photo this writes AVIF and WebP files in four widths to public/images/, a tiny blurred
preview, and an entry in src/photos.json. The site shows a photo as soon as its slot is listed
there; slots that are not listed keep their tinted block. Run `npm run build` afterwards.

Quality is chosen per file: the lowest setting whose result still scores 0.975 or better against
the resized original (SSIM), so smooth photos stay small and detailed ones keep their detail.
Photos are encoded in parallel, one per processor core.

Needs Pillow 11.3 or newer (for AVIF) and numpy:  pip install "pillow>=11.3" numpy
"""
import base64, io, json, os, re, sys
from multiprocessing import Pool

try:
    import numpy as np
    from PIL import Image, features
except ImportError:
    sys.exit('Install the two libraries first:  pip install "pillow>=11.3" numpy')

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = os.path.join(ROOT, 'public', 'images')
MANIFEST = os.path.join(ROOT, 'src', 'photos.json')
SLOTS = json.load(open(os.path.join(ROOT, 'tools', 'slots.json')))
WIDE = [800, 1280, 1920, 2560]      # full-screen photos
NORMAL = [480, 800, 1200, 1600]     # everything else
TARGET = 0.975                      # high enough that compression is not visible on close inspection
QUALITY = {'avif': range(54, 95, 4), 'webp': range(76, 98, 3)}
AVIF = features.check('avif')


def slug(s):
    return re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', s.lower()))


def crop_to(im, ratio):
    """Centre crop to the slot's shape, so a generator that returns a slightly different shape still fits."""
    w, h = im.size
    if abs(w / h - ratio) < 0.01:
        return im
    if w / h > ratio:
        nw = round(h * ratio); x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio); y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))


def lum(im):
    return np.asarray(im.convert('L'), dtype=np.float64)


def box(a, n=8):
    c = np.cumsum(np.cumsum(np.pad(a, ((1, 0), (1, 0))), axis=0), axis=1)
    return (c[n:, n:] - c[:-n, n:] - c[n:, :-n] + c[:-n, :-n]) / (n * n)


def ssim(a, b):
    mx, my = box(a), box(b)
    vx, vy, cv = box(a * a) - mx ** 2, box(b * b) - my ** 2, box(a * b) - mx * my
    return float((((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean())


def encode(im, ext, q, fast=False):
    buf = io.BytesIO()
    if ext == 'avif':
        im.save(buf, 'AVIF', quality=q, speed=6 if fast else 4)
    else:
        im.save(buf, 'WEBP', quality=q, method=6)
    return buf.getvalue()


def best(im, ext):
    """Binary search for the lowest quality that reaches TARGET. AVIF is searched with the fast encoder,
    then written once with the slower one, which only ever scores higher at the same setting."""
    ref = lum(im); qs = list(QUALITY[ext]); lo, hi = 0, len(qs) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if ssim(ref, lum(Image.open(io.BytesIO(encode(im, ext, qs[mid], fast=True))))) >= TARGET:
            hi = mid
        else:
            lo = mid + 1
    return encode(im, ext, qs[lo]), qs[lo]


def find_slot(name):
    stem = os.path.splitext(name)[0]
    m = re.match(r'^(\d+)', stem)
    if m:
        n = int(m.group(1))
        for s in SLOTS:
            if s['n'] == n:
                return s
    key = slug(re.sub(r'^\d+', '', stem))
    for s in SLOTS:
        if s['slot'] == key:
            return s
    return None


def widths_for(s, im):
    ws = [w for w in (WIDE if s.get('wide') else NORMAL) if w <= im.width] or [im.width]
    if im.width > ws[-1] * 1.15:        # keep the full size of the original as the sharpest step
        ws.append(im.width)
    return ws


def one(job):
    path, s, force, old = job
    name = os.path.basename(path)
    im = Image.open(path).convert('RGB')
    rw, rh = s['ratio']
    im = crop_to(im, rw / rh)
    if s['slot'] == 'share-image':     # the link preview picture is one fixed JPEG
        im.resize((1200, 630), Image.LANCZOS).save(os.path.join(ROOT, 'public', 'og.jpg'), quality=88, optimize=True, progressive=True)
        return s['slot'], None, 'wrote     public/og.jpg'
    widths = widths_for(s, im)
    if not force and old and old.get('w') == widths and all(os.path.exists(os.path.join(OUT, f"{s['slot']}-{w}.webp")) for w in widths):
        return s['slot'], old, 'up to date ' + name
    log = []
    for w in widths:
        r = im if w == im.width else im.resize((w, round(w * im.height / im.width)), Image.LANCZOS)
        for ext in (['avif'] if AVIF else []) + ['webp']:
            data, q = best(r, ext)
            p = os.path.join(OUT, f"{s['slot']}-{w}.{ext}")
            open(p, 'wb').write(data)
            log.append(f"wrote     {os.path.relpath(p, ROOT)}  q{q}  {len(data) // 1024} KB")
    tiny = im.resize((24, max(1, round(24 * im.height / im.width))), Image.LANCZOS)
    buf = io.BytesIO(); tiny.save(buf, 'WEBP', quality=50)
    return s['slot'], {'w': widths, 'avif': AVIF, 'blur': 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()}, '\n'.join(log)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    force = '--force' in sys.argv
    if not args:
        sys.exit(__doc__)
    src = args[0]
    os.makedirs(OUT, exist_ok=True)
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    if not AVIF:
        print('This Pillow cannot write AVIF, so only WebP files are made. Upgrade with: pip install "pillow>=11.3"')
    jobs = []
    for name in sorted(os.listdir(src)):
        if not name.lower().endswith(('.png', '.jpg', '.jpeg', '.webp', '.tif', '.tiff')):
            continue
        s = find_slot(name)
        if not s:
            print('skipped  ', name, ' (no slot with that number or name)'); continue
        jobs.append((os.path.join(src, name), s, force, manifest.get(s['slot'])))
    with Pool() as pool:
        results = pool.map(one, jobs)
    done = 0
    for slot, entry, log in results:
        print(log)
        if entry is not None:
            manifest[slot] = entry
        if entry is not None or slot == 'share-image':
            done += 1
    json.dump(manifest, open(MANIFEST, 'w'), indent=1, sort_keys=True)
    missing = [s for s in SLOTS if s['slot'] != 'share-image' and s['slot'] not in manifest]
    print(f"\n{done} photo(s) processed. {len(SLOTS) - 1 - len(missing)} of {len(SLOTS) - 1} slots now have a photo.")
    if missing:
        print('Still waiting for: ' + ', '.join(f"{s['n']:02d}" for s in missing))


if __name__ == '__main__':
    main()
