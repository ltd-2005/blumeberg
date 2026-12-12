#!/usr/bin/env python3
"""Re-encode the photos already in public/images with the current settings of make-photos.py.

usage:  python3 tools/reencode-photos.py

The originals still carry the generator's logo, which was removed by hand once, so this works from the
largest file already in public/images for each photo (logo-free) instead. It writes every width make-photos.py
would make, deletes widths that are no longer used, and updates the width lists in src/photos.json
(the blurred previews are kept).
"""
import glob, importlib.util, json, os
from multiprocessing import Pool
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('make_photos', os.path.join(HERE, 'make-photos.py'))
mp = importlib.util.module_from_spec(spec); spec.loader.exec_module(mp)
SLOT = {s['slot']: s for s in mp.SLOTS}


def one(job):
    slot, entry = job
    top = max(entry['w'])
    ext = 'avif' if entry.get('avif') and os.path.exists(os.path.join(mp.OUT, f'{slot}-{top}.avif')) else 'webp'
    im = Image.open(os.path.join(mp.OUT, f'{slot}-{top}.{ext}')).convert('RGB'); im.load()
    widths = mp.widths_for(SLOT[slot], im)
    files, size = {}, 0
    for w in widths:
        r = im if w == im.width else im.resize((w, round(w * im.height / im.width)), Image.LANCZOS)
        for e in (['avif'] if mp.AVIF else []) + ['webp']:
            files[f'{slot}-{w}.{e}'] = mp.best(r, e)[0]
    for name, data in files.items():
        open(os.path.join(mp.OUT, name), 'wb').write(data); size += len(data)
    for old in glob.glob(os.path.join(mp.OUT, f'{slot}-*.*')):
        if os.path.basename(old) not in files:
            os.remove(old)
    return slot, widths, size


def main():
    manifest = json.load(open(mp.MANIFEST))
    with Pool() as pool:
        for slot, widths, size in pool.imap_unordered(one, sorted(manifest.items())):
            manifest[slot]['w'] = widths
            print(f'{slot}: {widths}  {size // 1024} KB')
    json.dump(manifest, open(mp.MANIFEST, 'w'), indent=1, sort_keys=True)


if __name__ == '__main__':
    main()
