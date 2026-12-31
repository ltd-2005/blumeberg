#!/usr/bin/env python3
"""Turn finished photos into the files the site loads.

usage:  python3 tools/make-photos.py <folder with your photos> [--force]

Name each photo as IMAGE-PROMPTS.md says: its number, then its name. The name decides where it goes (the number is only
for keeping track), so files numbered from an older list still land in the right place. A bare number (07.png) works too.
For every photo this writes AVIF and WebP files in six widths (four for full-screen photos) to public/images/, a tiny blurred
preview, and an entry in src/photos.json. The site shows a photo as soon as its slot is listed
there; slots that are not listed keep their tinted block. Run `npm run build` afterwards.

Quality is one fixed setting per format, picked by eye (2026-12-12, Đạt asked for lighter files): AVIF 56 keeps
the grain and edges at arm's length at about a quarter of the old per-file SSIM 0.975 search. WebP is only the
fallback for browsers without AVIF, so it is lighter still. Widths sit close together so the browser can pick a
file just above the drawn size. Photos are encoded in parallel, one per processor core.
To re-encode the photos already in public/images with these settings, run tools/reencode-photos.py.

Needs Pillow 11.3 or newer (for AVIF):  pip install "pillow>=11.3"
"""
import base64, io, json, os, re, sys
from multiprocessing import Pool

try:
    from PIL import Image, features
except ImportError:
    sys.exit('Install Pillow first:  pip install "pillow>=11.3"')

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = os.path.join(ROOT, 'public', 'images')
MANIFEST = os.path.join(ROOT, 'src', 'photos.json')
SLOTS = json.load(open(os.path.join(ROOT, 'tools', 'slots.json')))
WIDE = [800, 1280, 1600, 1920]               # full-screen photos (1920 is plenty with the 1.5x cap in core.ts)
NORMAL = [480, 640, 800, 1000, 1200, 1600]   # everything else
QUALITY = {'avif': 56, 'webp': 70}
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


def encode(im, ext, q):
    buf = io.BytesIO()
    if ext == 'avif':
        im.save(buf, 'AVIF', quality=q, speed=4)
    else:
        im.save(buf, 'WEBP', quality=q, method=6)
    return buf.getvalue()


def best(im, ext):
    q = QUALITY[ext]
    return encode(im, ext, q), q


def find_slot(name):
    """The name decides, not the number: files numbered from an older list must never land on another camera."""
    stem = slug(os.path.splitext(name)[0])
    for key in (stem, re.sub(r'^\d+-', '', stem)):
        for s in SLOTS:
            if s['slot'] == key:
                return s
    if stem.isdigit():     # a bare number, such as 12.png, is a number from the current list
        return next((s for s in SLOTS if s['n'] == int(stem)), None)
    return None


def widths_for(s, im):
    ws = [w for w in (WIDE if s.get('wide') else NORMAL) if w <= im.width] or [im.width]
    # a full-screen photo that falls between two widths also gets a file at its own full width
    return ws + [im.width] if s.get('wide') and ws[-1] < im.width < WIDE[-1] else ws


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
            print('skipped  ', name, ' (no photo in the list has that name; copy it from IMAGE-PROMPTS.md)'); continue
        jobs.append((os.path.join(src, name), s, force, manifest.get(s['slot'])))
    with Pool() as pool:
        results = pool.map(one, jobs)
    done = 0
    for slot, entry, _ in results:         # widths a smaller new photo no longer has must not stay behind from the old one
        for f in os.listdir(OUT):
            m = re.match(r'(.+)-(\d+)\.(avif|webp)$', f)
            if entry and m and m.group(1) == slot and int(m.group(2)) not in entry['w']:
                os.remove(os.path.join(OUT, f))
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
