#!/usr/bin/env python3
"""Write IMAGE-PROMPTS.md and tools/slots.json from tools/photo-list.json.

usage:  python3 tools/build-prompts.py

tools/photo-list.json is the one place that says which photos the site has, in batches. A photo's number is its place in
that list, so adding, removing or moving a photo renumbers everything (file, tables, cross references) in one go.
The script stops if a photo slot in src/ has no prompt, if a prompt has no slot, or if a prompt is over 4,000 characters.
"""
import json, os, re, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
P = lambda *a: os.path.join(ROOT, *a)
BATCHES = json.load(open(P('tools', 'photo-list.json')))
slug = lambda s: re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', s.lower()))

n = 0
for b in BATCHES:
    b['from'] = n + 1
    for p in b['photos']:
        n += 1; p['n'] = n; p.setdefault('slot', slug(p['label'])); p['batch'] = b
    b['to'] = n
PHOTOS = [p for b in BATCHES for p in b['photos']]
NUM = {p['label']: p['n'] for p in PHOTOS}
TOTAL = len(PHOTOS)
ratio = lambda p: ':'.join(map(str, p['ratio']))
name = lambda p: f"{p['n']}-{p['slot']}"
run = lambda ns: ', '.join(map(str, ns))
rng = lambda b: f"{b['from']} to {b['to']}"
one = lambda **k: next(p['n'] for p in PHOTOS if all(p.get(a) == v for a, v in k.items()))
of = lambda t: run(p['n'] for p in PHOTOS if p['type'] == t)

SHAPE = {'16:9': ('16:9 landscape', '5120 x 2880'), '1:1': ('1:1 square', '4096 x 4096'), '4:3': ('4:3 landscape', '4800 x 3600'),
         '4:5': ('4:5 portrait', '3600 x 4500'), '3:2': ('3:2 landscape', '4800 x 3200'), '3:4': ('3:4 portrait', '3600 x 4800'),
         '21:9': ('21:9 ultra-wide landscape', '6048 x 2592 (2:1 if 21:9 is not offered)'), '1.91:1': ('1.91:1 wide landscape', '2400 x 1260 (2:1 or 16:9 if 1.91:1 is not offered)')}
SHAPE_KEY = lambda p: '1.91:1' if p['type'] == 'share' else ratio(p)

# Measured in the running site (computer 1360 and 1920 wide, phone 390 wide). Every photo is drawn 24% larger than its frame.
CROP = {
 'herobg': 'Full-screen background of the home page, softly blurred behind a very large word and a 3D camera, so it works as tone and light, not detail. Phones show only the middle 26% of the width: keep that band calm (soft glow, floor, a cabinet edge).',
 'grow': 'Opens small, then fills the screen. Phones keep only the middle 21% of the width. The whole open doorway and its step must sit inside that band, slightly left of the centre line.',
 'stock': 'A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.',
 'detail': 'Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.',
 'hand': 'Shown large in the view window, keeping the middle 80% both ways. Keep the camera and both hands inside the middle 60% of the frame, a little off the centre point.',
 'kit': 'A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.',
 'service': 'Fills a panel that opens and closes. Closed, it is a tall sliver keeping only the middle 19% of the width; on phones it is a wide strip keeping the middle 39% of the height. Put one strong part of the subject where those two bands cross, just left or right of the exact centre, and let the story spread sideways. White text covers the lower third: keep it darker and calm.',
 'pill': 'Shown very small, about 110 pixels wide, as a rounded pill inside a sentence, keeping the middle 57% of the height and 81% of the width. One bold, simple subject in the middle band, strong light and dark shapes, nothing fussy.',
 'step': 'Computers keep about the middle 62% of the width; phones cut it to a tall frame that keeps only the middle 42% of the width. Keep the main subject inside the middle 40% of the width and 70% of the height, a little off the centre point.',
 'pair': 'Shown at 16:9 with a slider that wipes from before to after, keeping the middle 74% of the height and 81% of the width. The lens glass must cross the vertical middle of the frame so both halves of the slider show glass.',
 'team': 'A tall tile that keeps the middle 81% both ways (74% of the height on phones). Keep the back, shoulders and hands inside that area, a little off the centre line.',
 'sell': 'Shown at 4:3 in a near-black section, keeping the middle 75% both ways. Keep the drawer inside the middle 60% of width and height, off the centre point; darks rich but detailed.',
 'band': 'On computers a wide band that keeps the middle 76% of the height; phones cut it to 4:3 and keep only the middle 48% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, calm surroundings out to both sides.',
 'proc': 'Shown small in a row of five steps, keeping the middle 77% both ways. One clear subject inside the middle 55% of the frame, a little off the centre point, readable at 220 pixels wide.',
 'timeline': 'Shown at 4:3 beside the year, keeping the middle 77% both ways. Keep the subject inside the middle 60% of the frame, a little off the centre point.',
 'share': 'Shown when a link to the site is shared. Some apps crop it to a square that keeps the middle 52% of the width. Keep the camera inside that area, off the centre point, calm background on both sides.',
}
SHOP = 'Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.'
PLACE = {'shop': SHOP,
 'street': 'Outdoors in Shoreditch, east London: Victorian yellow-brown brick, dark painted timber shopfronts with nothing written on them, worn stone and wet pavement.',
 'market': 'A Sunday street market off Brick Lane, east London: brick walls, worn pavement, plain canvas canopies. Nothing written anywhere.'}
STYLE = 'Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.'
REAL = 'Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.'
EDGE = 'The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.'
AVOID = 'invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.'


def prompt(p):
    shape, size = SHAPE[SHAPE_KEY(p)]
    crop = 'hand' if p['type'] == 'detail' and p.get('people') else p['type']
    L = [f"A realistic photograph, {shape}. {p['subject']}"]
    if p.get('identity'):
        L.append(f"IDENTITY: This is {p['identity']}. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.")
    if p.get('ref') and p['type'] != 'pair':
        L.append(f"REFERENCE: The very same item as photo {NUM[p['ref']]}, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.")
    for k, key in (('SCENE', 'scene'), ('COMPOSITION', 'composition'), ('LIGHT', 'light')):
        L.append(f'{k}: {p[key]}')
        if k == 'SCENE': L.append('PLACE: ' + PLACE[p.get('place', 'shop')])
        if k == 'COMPOSITION': L.append('CROP SAFETY: ' + CROP[crop])
    if p.get('headline'): L.append('HEADLINE: ' + p['headline'])
    if p.get('pair'): L.append('PAIR: ' + p['pair'])
    L += [f"COLOUR: From about {p['tint'][0]} at the top of the frame to about {p['tint'][1]} at the bottom.",
          'PEOPLE: ' + (p.get('people') or 'None. No people, hands, reflections of people or silhouettes anywhere in the frame.'),
          'STYLE: ' + STYLE, 'REALISM: ' + REAL, 'EDGE TO EDGE: ' + EDGE,
          f'OUTPUT: {shape}, {size} pixels or the largest size offered, highest quality.', 'AVOID: ' + AVOID, 'VARIATIONS: ' + p['variations']]
    return '\n'.join(L)


def status(p):
    return {'new': 'New', 'redo': 'Replace', 'keep': 'On the site, fine'}[p['status']]


def used_labels():
    src = ''
    for d, _, fs in os.walk(P('src')):
        for f in fs:
            if f.endswith('.ts'): src += open(os.path.join(d, f)).read()
    return set(re.findall(r"label: '([^']+)', tint:", src))


def main():
    labels, listed = used_labels(), {p['label'] for p in PHOTOS if p['type'] != 'share'}
    if labels != listed:
        sys.exit(f'Slots and prompts differ.\n  in src/ without a prompt: {sorted(labels - listed)}\n  prompt without a slot: {sorted(listed - labels)}')
    if len(listed) != TOTAL - 1: sys.exit('Two photos share a label.')
    long = [(p['n'], len(prompt(p))) for p in PHOTOS if len(prompt(p)) >= 4000]
    if long: sys.exit(f'Over 4,000 characters: {long}')

    by = lambda s: [p['n'] for p in PHOTOS if p['status'] == s]
    people = [p['n'] for p in PHOTOS if p.get('people')]
    lens = next(p for p in PHOTOS if p['label'].startswith('Nikon'))
    o = [f"""# Blumeberg Camera Works: image prompts

One prompt for each of the {TOTAL} pictures the site uses: {TOTAL - 1} on the pages and one link preview picture (photo {one(type='share')}). Every prompt stands alone, so you can paste any single one into an image generator. Each is under 4,000 characters.

No images have been generated from this version of the prompts. This file is written by `tools/build-prompts.py` from `tools/photo-list.json`; change the list, not this file.

## What to make first

| | Photos | How many |
|---|---|---|
| **New**: the site has no photo here yet | {run(by('new'))} | {len(by('new'))} |
| **Replace**: the photo on the site does not fit its place | {run(by('redo'))} | {len(by('redo'))} |
| **Fine**: the photo on the site fits; remake only if you want a fresh set | {run(by('keep'))} | {len(by('keep'))} |

So the shortest route is {len(by('new')) + len(by('redo'))} pictures. If you keep a photo that is already on the site, use it as the reference image where a prompt asks for that photo's number.

Why the {len(by('redo'))} need replacing:
"""]
    o += [f"- **{p['n']}. {p['label']}**: {p['why']}." for p in PHOTOS if p['status'] == 'redo']
    o.append(f"""
## Batches

Make each batch in one sitting, with the same tool and the same settings, so its photos match.

| Batch | Photos | What must match |
|---|---|---|""")
    note = lambda b: b['note'].replace('{0}', str(b['from']))
    o += [f"| {i}. {b['name']} | {rng(b)} | {note(b)} |" for i, b in enumerate(BATCHES, 1)]
    o.append(f"""
## File names

Save each picture under its number followed by the name shown above its prompt, for example `{name(lens)}.jpg`. The numbers run from 1 to {TOTAL} with no gaps, in batch order. PNG, JPG and WebP all work. Put them in one folder and run `python3 tools/make-photos.py <folder>` (see the README). The script goes by the name, so files that still carry a number from the old list of 50 land in the right place too; a bare number such as `{lens['n']}.png` is read as a number from this list.

## Every camera shows only itself

Each of the 12 items in the shop has a window with three photos: the main photo and two more of the very same item. Nothing else goes in there. For each item, make or pick the main photo first, attach it as the reference image for the other two, and throw away any result that turns into another model.

## How the pictures are cropped

Every photo is drawn about a quarter larger than its frame so it can drift under the cursor, and many are shown in more than one shape. These numbers were measured on the current site.

| Set | Generate at | Tightest crop on the site |
|---|---|---|
| Home page background ({of('herobg')}) | 16:9 | Phones keep the middle 26% of the width, softly blurred. |
| About opening picture ({of('grow')}) | 16:9 | Phones keep the middle 21% of the width. |
| Main photo of each shop item ({of('stock')}) | 1:1 | Tile keeps the middle 65% of the width; view window keeps the middle 58% of the height; the moving pill keeps the middle 38% of the height. |
| Second and third photo of each shop item ({of('detail')}) | 4:3, 4:5 or 1:1 | About the middle 77% both ways; the pill keeps the middle 51% of the height. |
| Rental kit ({of('kit')}) | 1:1 | Tile keeps the middle 65% of the width; home page cards the middle 74% of the height. |
| Services ({of('service')}) | 4:3 | Closed panel keeps the middle 19% of the width; phones keep the middle 39% of the height. |
| Headline pills ({of('pill')}) | 3:2 | Middle 57% of the height, about 110 pixels wide. No people. |
| First-time rental steps ({of('step')}) | 4:3 | Phones keep the middle 42% of the width. |
| Repair steps ({of('proc')}) | 4:3 | Middle 77% both ways, shown small. |
| Before and after ({of('pair')}) | 16:9 | Middle 74% of the height. The two must line up. |
| Timeline ({of('timeline')}) | 4:3 | Middle 77% both ways. |
| Team ({of('team')}) | 3:4 | Middle 74% of the height on phones. |
| Trade-in drawer ({of('sell')}) | 4:3 | Middle 75% both ways, inside a dark section. |
| Wide photos between sections ({of('band')}) | 21:9 | Phones keep the middle 48% of the width. |
| Link preview ({of('share')}) | 1.91:1 | Some apps keep only the middle 52% of the width. |

Keep the subject in the middle half of the frame, a little off the centre point, and let plain surroundings run out to the edges.

## No symmetry

Every prompt has its own COMPOSITION line with an off-axis angle and uneven grouping. If a result comes back centred, mirrored or lined up in a tidy row, make it again.

## People

{len(people)} of the {TOTAL} photos ({round(100 * len(people) / TOTAL)}%) include people: {run(people)}. They are busy with something, seen from behind or cropped at the shoulders. No face shows in any of them, not even a blurred one or part of a profile.

## Rules for the edges

Every picture must fill its canvas to all four edges: no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture. The site adds its own white print border. A generator that stamps its own mark in a corner cannot be stopped by a prompt: generate again or use another tool, and do not save that file. If plain borders keep appearing, the photo script can be made to trim them.

## Tips

1. Use a new seed for every picture that has no reference image, so angles and props do not repeat.
2. Generate at the largest size offered; the script makes the smaller files. In Midjourney add `--ar` with the ratio (for example `--ar 1:1`), `--style raw`, and `--no watermark, border`.
3. The two variations at the end of each prompt are optional. Use one when the first result looks too plain or too close to another picture.
4. Throw away anything with warped dials, melted screws, odd hands or invented writing.

## All pictures

| No. | File name | Shape | Used on | State |
|---|---|---|---|---|""")
    o += [f"| {p['n']} | `{name(p)}` | {SHAPE_KEY(p)} | {p['used']} | {status(p)} |" for p in PHOTOS]
    for i, b in enumerate(BATCHES, 1):
        o.append(f"\n# Batch {i}: {b['name']} (photos {rng(b)})\n\n{note(b)}")
        for p in b['photos']:
            extra = f" Attach photo {NUM[p['ref']]} as the reference image." if p.get('ref') else ''
            o.append(f"\n### {p['n']}. {p['label']}\n\nFile name: `{name(p)}` (add .jpg, .png or .webp). Used on: {p['used']}. Generate at {SHAPE_KEY(p)}. State: {status(p).lower()}.{extra}\n\n```text\n{prompt(p)}\n```")
    open(P('IMAGE-PROMPTS.md'), 'w').write('\n'.join(o) + '\n')
    slots = [{'n': p['n'], 'slot': p['slot'], 'label': p['label'], 'ratio': p['ratio'], 'batch': BATCHES.index(p['batch']) + 1, 'tint': p['tint'], **({'wide': True} if p.get('wide') else {})} for p in PHOTOS]
    json.dump(slots, open(P('tools', 'slots.json'), 'w'), indent=1, ensure_ascii=False)
    print(f'{TOTAL} prompts in {len(BATCHES)} batches, longest {max(len(prompt(p)) for p in PHOTOS)} characters, {len(people)} with people')


if __name__ == '__main__':
    main()
