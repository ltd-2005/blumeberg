# Blumeberg Camera Works: image prompts

This file has one prompt for each of the 50 pictures the site uses: 49 on the pages and one link preview picture. The site uses exactly these 50 different pictures and no others. Every prompt stands alone: it carries the shop description, the shared style, the realism rules, the crop notes, the output size and the avoid list, so you can paste any single prompt into an image generator without reading anything else. The headings match the captions on the tinted blocks of the site.

8 of the 50 photos include people (16, 32, 37, 42, 43, 44, 45, 47). None of them shows a face. No images have been generated from these prompts yet.

Each prompt is under 4,000 characters, which fits the limit of the common image tools.

## File names

Save each picture under its number followed by the name shown above its prompt, for example `7-nikon-fm2n-black-with-50mm.jpg`. The numbers run from 1 to 50 with no gaps, so it is easy to see what is still missing. PNG, JPG and WebP all work. Then run `python3 tools/make-photos.py <folder>` (see the README). The script finds each slot by the leading number, so `7.png` on its own works too.

## How the pictures are cropped

The site never shows a whole file. Every photo sits slightly enlarged inside its frame so it can drift under the cursor and settle as it scrolls in, which trims about a tenth off each side. Several photos are also shown at more than one shape. Each prompt says how much its tightest crop keeps. In short:

| Set | Generate at | Tightest crop on the site |
|---|---|---|
| Home page background (1) | 16:9 | Phones show the middle 26% of the width. Soft blur on top, so tone matters more than detail. |
| About opening picture (2) | 16:9 | A tall arch that keeps the middle 24% of the width, then full screen. |
| Shop stock (3-14) and rental kit (19-28) | 1:1 | 4:5 tile keeps the middle 65% of the width; 4:3 panel keeps the middle 60% of the height; home page cards crop both ways. |
| Product details (15-18) | 4:3, 4:5 or 1:1 | Middle 81% in both directions. |
| Services (29-32) | 4:3 | A closed panel keeps the middle 20% of the width; an open one about 65%. |
| Headline pills (33-35) | 3:2 | Middle 57% of the height, shown about 110 pixels wide. |
| First-time rental cards (36-39) | 4:3 | Middle 69% of the width. |
| Before and after (40-41) | 16:9 | Middle 81% in both directions. The two must line up. |
| Team (42-45) | 3:4 | Middle 81% in both directions. |
| Trade-in drawer (46) | 4:3 | Middle 81% in both directions, inside a dark section. |
| Wide photos between sections (47-49) | 21:9 | Middle 81% on computers. Phones cut to 4:3, keeping the middle 46% of the width. |
| Link preview (50) | 1.91:1 | Some apps crop to the middle 52% of the width. |

The rule behind every prompt: keep the subject in the middle half of the frame, a little off the centre point, and let plain surroundings run out to the edges.

## Rules for the edges

Every picture must fill its canvas to all four edges. No white or coloured border, no frame or mat, no rounded corners, no drop shadow, no letterbox bars, no vignette box, no watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture. Each prompt repeats this. A generator that stamps its own mark in a corner cannot be stopped by a prompt: generate again or use another tool, and do not save that file. If borders keep appearing, ask and the photo script can be made to trim a plain border automatically.

## How to get a consistent set

1. Make photo 1 first and keep it as the look of the shop. Use it as a style or reference image for every other interior photo if your tool allows that.
2. Make 40 before 41 and give 40 to the tool as the reference image for 41. Words alone will not keep the lens in the same place.
3. Photo 48 shows the same repair room as 31 and 34: make it after them and use one as a reference image.
4. Product details 15 and 16 go with photo 3, 17 goes with 4, and 18 goes with 5. Use the main photo as a reference image.
5. Use a new seed for every other picture, so angles and props do not repeat.
6. Generate at the largest size offered and let the script make the smaller files. In Midjourney add `--ar` with the ratio (for example `--ar 1:1`), `--style raw`, and `--no text, logo, watermark, border`.
7. Each prompt ends with two variations. They are optional: add one to the prompt when the first result looks too plain or too close to another picture.
8. Throw away any result with warped dials, melted screws, odd hands or invented writing. A second try is cheaper than a photo that looks generated.

## All pictures

| No. | File name | Shape | Used on |
|---|---|---|---|
| 1 | `1-shop-floor-at-dusk-counter-and-glass-cabinets` | 16:9 | Home page, full-screen background |
| 2 | `2-the-shop-front-on-redchurch-street-at-opening-time` | 16:9 | About page, opening picture that grows from an arch to full screen |
| 3 | `3-leica-m6-chrome-three-quarter-view` | 1:1 | Shop grid tile, product panel, home page cards |
| 4 | `4-contax-t2-titanium-front` | 1:1 | Shop grid tile, product panel, home page cards |
| 5 | `5-hasselblad-500c-m-with-waist-level-finder` | 1:1 | Shop grid tile, product panel, home page cards |
| 6 | `6-pentax-67-ii-on-a-wooden-bench` | 1:1 | Shop grid tile, product panel, home page cards |
| 7 | `7-nikon-fm2n-black-with-50mm` | 1:1 | Shop grid tile, product panel, home page cards |
| 8 | `8-rolleiflex-2-8f-twin-lenses-front` | 1:1 | Shop grid tile, product panel, home page cards |
| 9 | `9-fujifilm-x100v-silver-on-grey-card` | 1:1 | Shop grid tile, product panel, home page cards |
| 10 | `10-sony-a7-iii-body-only-rear-screen-lit` | 1:1 | Shop grid tile, product panel, home page cards |
| 11 | `11-canon-ae-1-program-on-a-shelf-of-film` | 1:1 | Shop grid tile, product panel, home page cards |
| 12 | `12-polaroid-sx-70-folded-open-side` | 1:1 | Shop grid tile, product panel, home page cards |
| 13 | `13-zeiss-planar-50mm-front-element-catching-light` | 1:1 | Shop grid tile, product panel, home page cards |
| 14 | `14-helios-44-2-aperture-blades-visible` | 1:1 | Shop grid tile, product panel, home page cards |
| 15 | `15-m6-top-plate-shutter-dial` | 4:3 | Product panel |
| 16 | `16-m6-in-hand-on-redchurch-street` | 4:5 | Product panel |
| 17 | `17-t2-lens-extended` | 4:3 | Product panel |
| 18 | `18-hasselblad-finder-open-from-above` | 1:1 | Product panel |
| 19 | `19-sony-fx3-rigged-in-a-cage` | 1:1 | Rent grid tile, home page cards |
| 20 | `20-canon-c70-on-a-shoulder-rig` | 1:1 | Rent grid tile, home page cards |
| 21 | `21-pocket-6k-with-ssd-attached` | 1:1 | Rent grid tile, home page cards |
| 22 | `22-eos-r5-with-grip` | 1:1 | Rent grid tile, home page cards |
| 23 | `23-gfx100s-on-a-tripod-head` | 1:1 | Rent grid tile, home page cards |
| 24 | `24-rental-leica-with-film-rolls` | 1:1 | Rent grid tile, home page cards |
| 25 | `25-four-cinema-primes-in-a-foam-case` | 1:1 | Rent grid tile, home page cards |
| 26 | `26-sigma-cine-primes-lined-up` | 1:1 | Rent grid tile, home page cards |
| 27 | `27-aputure-600d-with-softbox-open` | 1:1 | Rent grid tile |
| 28 | `28-four-colour-tubes-leaning-on-a-wall` | 1:1 | Rent grid tile |
| 29 | `29-glass-cabinet-of-film-bodies` | 4:3 | About page, services panels |
| 30 | `30-cinema-kit-laid-out-on-a-grey-blanket` | 4:3 | About page, services panels |
| 31 | `31-open-shutter-assembly-under-a-lamp` | 4:3 | About page, services panels |
| 32 | `32-hands-passing-a-camera-over-the-counter` | 4:3 | About page, services panels |
| 33 | `33-trade-in-box-on-the-counter` | 3:2 | About page, inside the opening statement |
| 34 | `34-repair-bench-loupe-and-screwdrivers` | 3:2 | About page, inside the opening statement |
| 35 | `35-rental-shelves-labelled-cases` | 3:2 | About page, inside the opening statement |
| 36 | `36-booking-calendar-on-the-counter-screen` | 4:3 | Rent page, first-time cards |
| 37 | `37-id-check-at-the-counter-hands-only` | 4:3 | Rent page, first-time cards |
| 38 | `38-kit-check-case-open-on-the-bench` | 4:3 | Rent page, first-time cards |
| 39 | `39-returned-cases-stacked-by-the-door` | 4:3 | Rent page, first-time cards |
| 40 | `40-lens-with-fungus-before-cleaning` | 16:9 | Repairs page, before and after slider |
| 41 | `41-same-lens-after-cleaning` | 16:9 | Repairs page, before and after slider |
| 42 | `42-nadia-at-the-counter-back-to-camera` | 3:4 | About page, team |
| 43 | `43-tomasz-at-the-bench-head-down-over-a-shutter` | 3:4 | About page, team |
| 44 | `44-priya-packing-a-case-hands-and-shoulders` | 3:4 | About page, team |
| 45 | `45-callum-under-red-safelight-from-behind` | 3:4 | About page, team |
| 46 | `46-drawer-of-old-cameras-on-the-counter` | 4:3 | Shop page, trade-in section |
| 47 | `47-kit-case-leaving-through-the-door-from-behind` | 21:9 | Rent page, wide photo between sections |
| 48 | `48-repair-room-downstairs-bench-lamp-on` | 21:9 | Repairs page, wide photo under the title |
| 49 | `49-side-street-walk-from-the-station-morning` | 21:9 | Contact page, wide photo under the title |
| 50 | `50-share-image` | 1.91:1 | Link previews |

## Full-screen photos

The home page background and the opening picture of the About page.

### 1. Shop floor at dusk, counter and glass cabinets

File name: `1-shop-floor-at-dusk-counter-and-glass-cabinets` (add .jpg, .png or .webp). Used on: Home page, full-screen background. Generate at 16:9.

```text
A realistic photograph, 16:9 landscape. The shop floor of a small camera shop at dusk, seen from just inside the door: the long counter running away on the right, tall glass cabinets glowing warm on the left, shelves fading into the back.
SCENE: Closing time. Cabinet strip lights on, the last blue daylight in the window, a desk lamp lit at the far end of the counter. A stool pulled out at an angle, a cloth left on the counter.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera at chest height, turned about 25 degrees off the line of the counter so the room recedes on a diagonal. The cabinets take the left 40% and the counter the right 45%, unevenly; the brightest area is left of centre. Nothing important in the exact middle.
CROP SAFETY: This is the full-screen background of the home page. It sits behind a very large word and a 3D camera, softly blurred, so it must work as tone and light, not detail. Phones show only the middle 26% of the width. Keep that band calm: soft glow, floor, a cabinet edge.
LIGHT: Dusk. Cool blue window light from the left, warm cabinet strip lights and one desk lamp. Overall mid to light tones so dark text stays readable on top.
COLOUR: Overall tone from about #B9BDB8 at the top of the frame to about #5E625F at the bottom.
SET: One of two full-screen photos of the shop itself. Same building, same materials.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a rainy evening with wet reflections of the street in the window glass; (b) the same view ten minutes earlier with more daylight and the lamp not yet on.
```

### 2. The shop front on Redchurch Street at opening time

File name: `2-the-shop-front-on-redchurch-street-at-opening-time` (add .jpg, .png or .webp). Used on: About page, opening picture that grows from an arch to full screen. Generate at 16:9.

```text
A realistic photograph, 16:9 landscape. The front of a small camera shop on a narrow east London street at opening time, with the door propped open.
SCENE: A Victorian brick terrace with a dark-painted timber shopfront, one large window showing cameras on stepped shelves, a recessed doorway with a worn stone step, a drain pipe. The fascia board above the window is plain dark paint with no lettering at all. Pavement still damp, the neighbouring shutter half down.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Taken from across the narrow street, about 20 degrees off square so the shopfront recedes slightly to the right. The open door sits just left of the centre line; the window takes the right side. More pavement than sky.
CROP SAFETY: On the About page this photo first appears inside a tall arch that keeps only the middle 24% of the width, then grows to fill the screen. The open doorway and its step must sit inside that band, slightly left of the centre line.
LIGHT: Early morning, soft low sun from the left raking across the brick, warm light spilling out of the doorway, cool shade on the pavement.
COLOUR: Overall tone from about #BDBFBA at the top of the frame to about #34383A at the bottom.
SET: One of two full-screen photos of the shop itself. Same building, same materials.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) overcast flat light with the interior glowing more strongly; (b) low winter sun with a long shadow of a street lamp crossing the pavement.
```

## Shop stock

Twelve cameras and lenses for sale. One square photo each, used on the shop grid, in the product panel and on the floating cards of the home page.

### 3. Leica M6, chrome, three quarter view

File name: `3-leica-m6-chrome-three-quarter-view` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Leica M6 35mm rangefinder camera in silver chrome with black body covering and a compact 50mm lens, in a three quarter view from the front left and slightly above.
SCENE: On the dark grey linoleum counter top, on a folded grey lens cloth. A lens cap lies a hand's width away. Cabinet glass far behind, out of focus.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 35 degrees, body a little right of the centre point, lens pointing to the lower left. The cap and cloth edge break the space on one side only.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Cool window light from the left, a soft warm kick from the cabinet lights on the far edge of the top plate.
COLOUR: Overall tone from about #C9CBC7 at the top of the frame to about #4B4E50 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the strap attached and trailing out of frame to the right; (b) a lower camera angle, almost level with the top plate.
```

### 4. Contax T2, titanium, front

File name: `4-contax-t2-titanium-front` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Contax T2 compact 35mm camera with a champagne titanium shell, seen from the front with the lens retracted flush.
SCENE: Standing upright on a pale plaster ledge by the window, a short wrist strap curled beside it. Fine brushing visible in the titanium, light wear on the corners.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen about 20 degrees off straight-on and slightly from above, the camera left of the centre point, the strap curling away to the right. Not a flat front view.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Soft side light from the window on the left, long gentle shadow to the right on the plaster.
COLOUR: Overall tone from about #D2C9B8 at the top of the frame to about #5D5548 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) resting on its back on a sheet of brown wrapping paper; (b) a closer view with the viewfinder window nearest the lens.
```

### 5. Hasselblad 500C/M with waist level finder

File name: `5-hasselblad-500c-m-with-waist-level-finder` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Hasselblad 500C/M medium format camera, chrome and black, with an 80mm lens and its waist level finder hood popped up.
SCENE: On the oak workbench downstairs, a film back's dark slide lying beside it and a blower brush behind. The cube shape of the body is clear.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Three quarter view from the front right and a little above, body right of the centre point, the dark slide pointing off to the lower left. The lamp arm cuts in from one top corner only.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Warm desk lamp from the upper right, cool fill from a basement window on the left. Deep shadow under the lens.
COLOUR: Overall tone from about #C4C6C4 at the top of the frame to about #2F3234 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the finder hood closed flat; (b) seen from further back with the wall of hand tools soft behind.
```

### 6. Pentax 67 II on a wooden bench

File name: `6-pentax-67-ii-on-a-wooden-bench` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Pentax 67 II medium format camera, a large black SLR-shaped body with a prism finder and a big standard lens, resting on a wooden bench.
SCENE: A worn oak bench with dents and an old ring mark. The camera's wide strap is bunched behind it. Its size shows against a small screwdriver lying nearby.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 40 degrees, sitting left of the centre point and slightly back, the strap trailing to the right edge. Bench edge runs on a diagonal.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Warm lamp light from the left front, darker room behind, soft highlight along the lens barrel.
COLOUR: Overall tone from about #B8B1A6 at the top of the frame to about #3E3934 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) lens cap on, cap catching the light; (b) camera tipped back on its strap lugs so the lens looks slightly upward.
```

### 7. Nikon FM2n, black, with 50mm

File name: `7-nikon-fm2n-black-with-50mm` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A black Nikon FM2n 35mm SLR with a 50mm lens, black paint worn to brass on the edges of the top plate.
SCENE: On the grey linoleum counter beside a short stack of plain film canisters. A thin neck strap lies loosely across the counter.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Three quarter view from the front right, camera right of the centre point and angled about 30 degrees, canisters grouped unevenly on the left: two standing, one on its side.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Cool window light from the left, small bright reflection in the front element, soft shadow to the right.
COLOUR: Overall tone from about #ABAEAF at the top of the frame to about #26292B at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the film advance lever pulled out as if mid-wind; (b) no canisters, a folded cloth instead.
```

### 8. Rolleiflex 2.8F, twin lenses, front

File name: `8-rolleiflex-2-8f-twin-lenses-front` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Rolleiflex 2.8F twin lens reflex camera seen from the front: an upright box body with two lenses one above the other, focusing hood closed.
SCENE: Standing on a low stack of two old cloth-bound books without titles on a cabinet shelf, a leather case lying open behind it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: About 25 degrees off straight-on so one side panel with its crank shows, camera left of the centre point, the open case filling the right background. The books are not squared to each other.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Warm strip light from above and behind, cool daylight on the front from the left. Glass shelf edge catching a line of light.
COLOUR: Overall tone from about #CDC8BD at the top of the frame to about #3C3833 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) focusing hood open; (b) on the bare counter with the neck strap looped in front.
```

### 9. Fujifilm X100V, silver, on grey card

File name: `9-fujifilm-x100v-silver-on-grey-card` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A silver Fujifilm X100V compact digital camera with a fixed lens, black body covering, on a sheet of mid grey card.
SCENE: A plain sheet of grey card curved up slightly at the back, one corner of the card dog-eared. A small lens hood lies off to one side.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera angled about 30 degrees and placed right of the centre point, seen from slightly above; the card's edge crosses a lower corner on a diagonal; the hood sits lower left.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Soft even daylight from the left with a gentle shadow, a faint warm reflection on the top plate.
COLOUR: Overall tone from about #D0D2D0 at the top of the frame to about #55595B at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the hood fitted to the lens; (b) the rear three quarter view with the screen off and dark.
```

### 10. Sony A7 III, body only, rear screen lit

File name: `10-sony-a7-iii-body-only-rear-screen-lit` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Sony A7 III mirrorless camera body without a lens, body cap fitted, seen from the rear three quarter with its screen softly lit.
SCENE: On the counter in a dimmer corner. The rear screen glows with a soft out-of-focus picture of the shop interior and shows no icons, menus or writing. A battery lies next to the body.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Body turned about 35 degrees so the grip is nearest, placed left of the centre point; the battery sits to the right, not parallel to anything.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Low room light, the screen's own cool glow on the counter top, a warm rim from a cabinet behind.
COLOUR: Overall tone from about #A6AAAD at the top of the frame to about #202326 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) screen tilted out on its hinge; (b) seen from the front with the sensor chamber covered by the cap.
```

### 11. Canon AE-1 Program on a shelf of film

File name: `11-canon-ae-1-program-on-a-shelf-of-film` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Canon AE-1 Program 35mm SLR in silver and black with a 50mm lens, sitting on a shelf among rolls of film.
SCENE: A black steel shelf. Around the camera are plain film boxes in faded yellow, green and white with their printed sides turned away, and a few loose canisters. A little dust on the shelf.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Shelf seen about 30 degrees from the right so it recedes to the left; the camera sits right of the centre point, boxes piled unevenly on the left and one fallen forward.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Warm strip light from above, cool spill from the window, soft shadows between the boxes.
COLOUR: Overall tone from about #C3C0BA at the top of the frame to about #3A3835 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera's back open showing the empty film chamber; (b) fewer boxes and more empty shelf.
```

### 12. Polaroid SX-70 folded open, side

File name: `12-polaroid-sx-70-folded-open-side` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Polaroid SX-70 folding instant camera opened into its angular working shape, seen from the side: brushed chrome with tan leather panels.
SCENE: On the pale plaster window ledge. The leather shows creases and the chrome has fine scratches. A plain white instant print with nothing on it lies face down nearby.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: True side profile turned about 15 degrees toward the camera, placed left of the centre point with the lens end pointing right; the print sits lower right at a careless angle.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Daylight from behind and left, bright edge along the chrome, soft shadow forward onto the ledge.
COLOUR: Overall tone from about #D9D0C3 at the top of the frame to about #5B4F44 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera half folded; (b) seen slightly from above so the leather top panel shows.
```

### 13. Zeiss Planar 50mm, front element catching light

File name: `13-zeiss-planar-50mm-front-element-catching-light` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Zeiss Planar 50mm lens standing on its rear cap, its front element catching the light with purple and amber coating reflections.
SCENE: On the green cutting mat of the repair bench, a front lens cap and a microfibre cloth nearby. A few dust specks on the barrel.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Looking down at about 40 degrees into the front element, lens right of the centre point; the cap lower left, cloth edge entering from the top left corner.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Desk lamp from the upper left making the coating glow, darker bench around, soft shadow to the right.
COLOUR: Overall tone from about #BCC3C6 at the top of the frame to about #2A3236 at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lens lying on its side with the aperture ring facing up; (b) a lower angle so the glass shows a reflection of the window.
```

### 14. Helios 44-2, aperture blades visible

File name: `14-helios-44-2-aperture-blades-visible` (add .jpg, .png or .webp). Used on: Shop grid tile, product panel, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Helios 44-2 58mm lens, an old Soviet lens with a worn black barrel, looking into the front with the eight aperture blades closed down to a small opening.
SCENE: On the oak bench, lying tilted on a folded cloth. Paint is worn through on the focusing ring and there is a little oil sheen on the blades.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen about 30 degrees off the lens axis so the opening is an oval, lens left of the centre point; the cloth runs off to the right edge.
CROP SAFETY: The site crops this square three ways: a tall 4:5 shop tile that keeps the middle 65% of the width, a wide 4:3 panel that keeps the middle 60% of the height, and floating cards on the home page. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Lamp from the right skimming the blades so each one shows, deep shadow inside the barrel.
COLOUR: Overall tone from about #BDB7AC at the top of the frame to about #322E2A at the bottom.
SET: One of twelve shop stock photos. All share the same shop, light and honest second-hand condition; each gets its own surface, angle and props, never a catalogue series.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lens held upright on its rear cap; (b) blades wide open showing the glass through to the bench.
```

## Product details

Extra pictures inside the product panel.

### 15. M6 top plate, shutter dial

File name: `15-m6-top-plate-shutter-dial` (add .jpg, .png or .webp). Used on: Product panel. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A close view from above of the top plate of a chrome Leica M6: the shutter speed dial, the film advance lever, the shutter release and the small frame counter window.
SCENE: Fine brushing in the chrome, tiny scratches, a speck of dust by the dial. The numerals on the dial are tiny, soft and partly in shadow; no readable words anywhere.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: The top plate runs across the frame on a diagonal from lower left to upper right; the dial sits right of the centre point; the lever points off toward a corner.
CROP SAFETY: Shown at this shape inside the product panel, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep everything that matters inside that area and let the outer tenth on each side be plain surroundings.
LIGHT: Raking window light from the left, bright edge on the lever, soft shadow under the dial.
COLOUR: Overall tone from about #D4D5D1 at the top of the frame to about #6A6D6E at the bottom.
SET: A detail picture that goes with one of the shop stock photos. Same camera, same condition and same light as its main photo.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the advance lever pulled out; (b) a slightly wider view that includes the rewind crank.
```

### 16. M6 in hand on Redchurch Street

File name: `16-m6-in-hand-on-redchurch-street` (add .jpg, .png or .webp). Used on: Product panel. Generate at 4:5.

```text
A realistic photograph, 4:5 portrait. A chrome Leica M6 held in two hands at chest height on a Shoreditch street.
SCENE: Outside on Redchurch Street: soft out-of-focus brick, a dark shopfront and a pale sky behind. The person wears a dark wool coat; one thumb rests on the advance lever. Short clean nails, real skin with fine lines.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Hands and camera sit right of the centre line, the body turned about 30 degrees, coat filling the lower left. The street recedes on the left.
CROP SAFETY: Shown at this shape inside the product panel, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep everything that matters inside that area and let the outer tenth on each side be plain surroundings.
LIGHT: Overcast London daylight, soft and even, a little brighter from the left.
COLOUR: Overall tone from about #A9AFAE at the top of the frame to about #3C4143 at the bottom.
SET: A detail picture that goes with one of the shop stock photos. Same camera, same condition and same light as its main photo.
PEOPLE: One person, shown from mid-chest down to the hands only, cropped above the shoulders. No face, chin or head in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:5 portrait, 3600 x 4500 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one hand lifting the camera by its strap; (b) the camera lowered at hip height, seen from slightly behind the person.
```

### 17. T2 lens extended

File name: `17-t2-lens-extended` (add .jpg, .png or .webp). Used on: Product panel. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A champagne titanium Contax T2 compact camera with its lens barrel extended, seen from the front right.
SCENE: On the grey counter top, switched on. The small front element shows a clean reflection of the window. Light wear on the lens ring.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 40 degrees with the extended lens pointing lower left, body right of the centre point; open counter to the left.
CROP SAFETY: Shown at this shape inside the product panel, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep everything that matters inside that area and let the outer tenth on each side be plain surroundings.
LIGHT: Cool window light from the left along the lens barrel, warm edge light from the cabinets behind.
COLOUR: Overall tone from about #CFC6B3 at the top of the frame to about #4A4337 at the bottom.
SET: A detail picture that goes with one of the shop stock photos. Same camera, same condition and same light as its main photo.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) seen from above showing the top dials softly; (b) closer, the lens filling a third of the frame.
```

### 18. Hasselblad, finder open from above

File name: `18-hasselblad-finder-open-from-above` (add .jpg, .png or .webp). Used on: Product panel. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Hasselblad 500C/M seen from directly above with its waist level finder open, the ground glass glowing with a soft upside-down picture of the room.
SCENE: On the oak bench. The four flaps of the finder hood stand up around the glass; the picture on the glass is a blur of window light and shelves, with no detail to read.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 20 degrees to the frame edges and placed left of the centre point; the bench grain runs on a diagonal; a blower brush sits in the upper right.
CROP SAFETY: Shown at this shape inside the product panel, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep everything that matters inside that area and let the outer tenth on each side be plain surroundings.
LIGHT: Dim room, the ground glass the brightest thing, lamp light catching the chrome edges from the right.
COLOUR: Overall tone from about #BFC2C0 at the top of the frame to about #383B3D at the bottom.
SET: A detail picture that goes with one of the shop stock photos. Same camera, same condition and same light as its main photo.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the magnifier flipped up over the glass; (b) a hand's shadow falling across one corner of the bench only.
```

## Rental kit

Ten rental items. The first eight also appear on the floating cards of the home page.

### 19. Sony FX3 rigged in a cage

File name: `19-sony-fx3-rigged-in-a-cage` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Sony FX3 compact cinema camera rigged in an aluminium cage with a top handle, a small monitor and a zoom lens.
SCENE: On the black steel rental shelf, cables tied back with a fabric strap, a blank white tag on a string hanging from the handle.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Three quarter view about 40 degrees from the front left, rig right of the centre point, monitor angled toward the camera; shelf upright cuts in on the left only.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Cool daylight from the left, warm cabinet glow behind, small highlights along the cage edges.
COLOUR: Overall tone from about #A8ACAF at the top of the frame to about #1F2225 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) on the counter with the monitor folded down; (b) without the lens, body cap on.
```

### 20. Canon C70 on a shoulder rig

File name: `20-canon-c70-on-a-shoulder-rig` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Canon C70 cinema camera mounted on a shoulder rig with a shoulder pad, two hand grips and a matte box.
SCENE: Resting on the oak bench with the rig's rods pointing away, a coiled cable and a battery beside it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen from the rear left three quarter and a little above, rig left of the centre point and running back on a diagonal; battery and cable grouped lower right.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Lamp from the upper right, soft cool fill from the left, matte black surfaces holding detail.
COLOUR: Overall tone from about #AEB0B1 at the top of the frame to about #232629 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) standing on a low tripod instead of the bench; (b) hand grips folded in for packing.
```

### 21. Pocket 6K with SSD attached

File name: `21-pocket-6k-with-ssd-attached` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Blackmagic Pocket Cinema Camera 6K with a small SSD drive clamped to its side on a short cable.
SCENE: On the grey counter, lens fitted, the rear screen dark. A spare memory card case lies closed beside it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 35 degrees showing the side with the drive, placed right of the centre point; the cable makes a loose loop toward the lower left.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Window light from the left, a soft reflection on the dark screen, shadow to the right.
COLOUR: Overall tone from about #B1B3B4 at the top of the frame to about #2A2C2F at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) seen from the front with the drive just visible; (b) in a small cage with a top handle.
```

### 22. EOS R5 with grip

File name: `22-eos-r5-with-grip` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Canon EOS R5 mirrorless camera with a battery grip fitted and a standard zoom lens.
SCENE: Standing on the counter on its grip, a second battery and a wrist strap next to it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Three quarter view about 35 degrees from the front right and slightly below eye level, camera left of the centre point, lens pointing lower right; the loose items on the right, uneven.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Cool side light from the window, warm strip-light reflection in the lens front.
COLOUR: Overall tone from about #ABAFB1 at the top of the frame to about #25282A at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) lying on its back with the lens up; (b) lens off and capped beside the body.
```

### 23. GFX100S on a tripod head

File name: `23-gfx100s-on-a-tripod-head` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A Fujifilm GFX100S medium format digital camera on a tripod head, with a large standard lens.
SCENE: In the shop near the window, only the top of the tripod and the head in view. A cable release hangs from the camera.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen from the side at about 30 degrees, camera right of the centre point and tilted slightly down; the tripod leg enters from the lower left corner; window blur on the left.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Strong soft daylight from the left, darker room behind, clean highlight on the lens barrel.
COLOUR: Overall tone from about #BBBDBD at the top of the frame to about #2F3233 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) camera in upright orientation on the head; (b) a wider view with more of the tripod.
```

### 24. Rental Leica with film rolls

File name: `24-rental-leica-with-film-rolls` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A black Leica M film camera kept for rental, its paint worn to brass on the corners, with three rolls of 35mm film.
SCENE: On a folded grey blanket on the counter. The film canisters are plain, one standing, two on their sides with their leaders out. A blank white rental tag hangs from the strap lug.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 30 degrees and placed left of the centre point; the film scattered to the lower right, not in a line.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Cool window light from the left, soft folds of shadow in the blanket.
COLOUR: Overall tone from about #C4C4BF at the top of the frame to about #3E3F3D at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera's base plate off beside it for loading; (b) only one roll, standing.
```

### 25. Four cinema primes in a foam case

File name: `25-four-cinema-primes-in-a-foam-case` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. A hard carry case open on the bench with four cinema prime lenses in foam cut-outs.
SCENE: Three lenses sit in their cut-outs with caps on; the fourth has been lifted out and stands on the bench beside the case with its cap off. The foam is slightly worn at the edges.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Case seen from the front left corner and from above at about 45 degrees so it sits on a diagonal, its body left of the centre point; the lifted lens lower right. The lid leans back unevenly.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Lamp from the upper right, soft daylight from the left, glints on the lens gear rings.
COLOUR: Overall tone from about #B7B4AD at the top of the frame to about #2E2C29 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) all four lenses in the case and one cap resting on the foam; (b) the case half closed.
```

### 26. Sigma cine primes lined up

File name: `26-sigma-cine-primes-lined-up` (add .jpg, .png or .webp). Used on: Rent grid tile, home page cards. Generate at 1:1.

```text
A realistic photograph, 1:1 square. Five Sigma cine prime lenses of different lengths standing on a counter.
SCENE: On the grey linoleum counter. The lenses stand at slightly different distances from the camera, two close together, one apart, front caps off on two of them. Focus gear rings visible.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: The group recedes on a diagonal from lower left to upper right and is never a straight row; the nearest lens sits left of the centre point and is the sharpest; spacing between lenses is uneven.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Cool window light from the left, each barrel with a long soft highlight, warm blur of cabinets behind.
COLOUR: Overall tone from about #ADB0B2 at the top of the frame to about #222528 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one lens lying on its side in front; (b) three lenses only, more counter showing.
```

### 27. Aputure 600d with softbox open

File name: `27-aputure-600d-with-softbox-open` (add .jpg, .png or .webp). Used on: Rent grid tile. Generate at 1:1.

```text
A realistic photograph, 1:1 square. An Aputure 600d LED light on a stand with a large round softbox open and glowing.
SCENE: In the back of the shop on the concrete floor, a sandbag on the stand's leg, the power cable running across the floor to a control box.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Softbox seen about 45 degrees from the side so it is an oval, placed right of the centre point; the stand and sandbag lower left; the wall behind catches uneven spill.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: The softbox itself is the main light, dimmed so its fabric keeps texture; the room around falls to grey.
COLOUR: Overall tone from about #C9C7C1 at the top of the frame to about #484640 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) softbox off and collapsed halfway; (b) seen from behind with light spilling past its edge.
```

### 28. Four colour tubes leaning on a wall

File name: `28-four-colour-tubes-leaning-on-a-wall` (add .jpg, .png or .webp). Used on: Rent grid tile. Generate at 1:1.

```text
A realistic photograph, 1:1 square. Four LED tube lights leaning against a plaster wall, switched on.
SCENE: The tubes lean at slightly different angles on the concrete floor, one shorter than the others. They glow warm white, pale lilac, cool white and one safelight red, all dimmed and soft. Cables pool at the bottom.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: The group sits left of the centre point, spaced unevenly with two nearly touching; seen about 30 degrees along the wall so the tubes overlap a little.
CROP SAFETY: The site crops this square to a tall 4:5 rental tile that keeps the middle 65% of the width, and to floating cards on the home page that keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, with plain surroundings out to every edge.
LIGHT: Only the tubes and a little grey daylight; their glow washes softly up the plaster and mixes on the floor.
COLOUR: Overall tone from about #B9B3BA at the top of the frame to about #2F2B33 at the bottom.
SET: One of ten rental kit photos. All share the same shop and light and show working equipment, clean but used; each gets its own surface, angle and props.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one tube lying on the floor in front; (b) only the red and the warm white lit.
```

## The four services

About page, the panels that open and close: Buy, Rent, Repair, Sell.

### 29. Glass cabinet of film bodies

File name: `29-glass-cabinet-of-film-bodies` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A tall glass cabinet full of second-hand film cameras on glass shelves.
SCENE: Inside the shop. Cameras of different sizes sit at different angles with small blank tags on strings. One shelf has a gap where a camera has been taken out. Warm strip lights run down the cabinet's steel frame.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Cabinet seen about 30 degrees from its front so the shelves recede to the right. One dark steel upright of the cabinet frame, with a lit camera beside it, stands just right of the centre line for the narrow crop. Shelves are unevenly filled.
CROP SAFETY: This photo fills a panel that opens and closes. Closed, the panel is a tall sliver that keeps only the middle 20% of the width; open, it keeps about the middle 65% of the width. Put one strong upright part of the subject in that narrow middle band, slightly left or right of the exact centre line, and let the rest of the story spread sideways. White text sits over the lower third, so keep the lower third darker and calm.
LIGHT: Warm strip lights inside the cabinet, cool daylight reflecting faintly in the glass, darker floor below.
COLOUR: Overall tone from about #C8C9C5 at the top of the frame to about #3D403F at the bottom.
SET: One of four photos for the services panels. All four share the same shop and light; each shows a different activity.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the cabinet door standing open; (b) evening, the cabinet the only light source.
```

### 30. Cinema kit laid out on a grey blanket

File name: `30-cinema-kit-laid-out-on-a-grey-blanket` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A cinema camera kit laid out for a hire on a grey moving blanket: camera body, three lenses, batteries, a monitor, cables and a tripod head.
SCENE: On the concrete floor of the shop. Items are grouped by kind but loosely, some overlapping the blanket's stitched edge, a cable half uncoiled.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen from standing height at about 50 degrees, not straight down, with the blanket running on a diagonal. The camera body stands upright just left of the centre line for the narrow crop; lenses to one side, smaller items scattered wider on the other.
CROP SAFETY: This photo fills a panel that opens and closes. Closed, the panel is a tall sliver that keeps only the middle 20% of the width; open, it keeps about the middle 65% of the width. Put one strong upright part of the subject in that narrow middle band, slightly left or right of the exact centre line, and let the rest of the story spread sideways. White text sits over the lower third, so keep the lower third darker and calm.
LIGHT: Soft daylight from the left, long gentle shadows to the right, darker toward the bottom edge.
COLOUR: Overall tone from about #AFB4B7 at the top of the frame to about #262A2E at the bottom.
SET: One of four photos for the services panels. All four share the same shop and light; each shows a different activity.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) an open hard case at the top edge of the blanket; (b) fewer items and more blanket.
```

### 31. Open shutter assembly under a lamp

File name: `31-open-shutter-assembly-under-a-lamp` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. An open camera shutter assembly on a repair bench under a desk lamp: thin blades, small springs and brass gears exposed.
SCENE: On the green cutting mat. A dish with tiny screws, fine tweezers and a loupe sit around it. The camera's top cover lies off to one side.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen at about 40 degrees from the front left. The lamp's arm and shade come down just right of the centre line so the narrow crop shows lamp above and shutter below; tools spread unevenly to the left.
CROP SAFETY: This photo fills a panel that opens and closes. Closed, the panel is a tall sliver that keeps only the middle 20% of the width; open, it keeps about the middle 65% of the width. Put one strong upright part of the subject in that narrow middle band, slightly left or right of the exact centre line, and let the rest of the story spread sideways. White text sits over the lower third, so keep the lower third darker and calm.
LIGHT: One warm pool of lamp light on the mechanism, the rest of the bench falling into shadow, lower third dark.
COLOUR: Overall tone from about #C2BDB3 at the top of the frame to about #3B362F at the bottom.
SET: One of four photos for the services panels. All four share the same shop and light; each shows a different activity.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lamp lower and the pool of light smaller; (b) a wider view with the drawer unit behind.
```

### 32. Hands passing a camera over the counter

File name: `32-hands-passing-a-camera-over-the-counter` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A camera being handed across a shop counter from one pair of hands to another.
SCENE: A silver and black 35mm camera mid-exchange over the grey linoleum counter. One rolled grey shirt sleeve, one dark jacket cuff. An open cardboard box on the counter.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen from the side of the counter at about 30 degrees. The camera and the two nearest hands meet just left of the centre line for the narrow crop; forearms come in from opposite sides at different heights; the box sits to the right.
CROP SAFETY: This photo fills a panel that opens and closes. Closed, the panel is a tall sliver that keeps only the middle 20% of the width; open, it keeps about the middle 65% of the width. Put one strong upright part of the subject in that narrow middle band, slightly left or right of the exact centre line, and let the rest of the story spread sideways. White text sits over the lower third, so keep the lower third darker and calm.
LIGHT: Cool window light from the left across the hands, warm cabinets behind, darker counter front in the lower third.
COLOUR: Overall tone from about #BEB9B0 at the top of the frame to about #46413A at the bottom.
SET: One of four photos for the services panels. All four share the same shop and light; each shows a different activity.
PEOPLE: Two people, hands and forearms only, cropped well below the shoulders. Natural hands with five fingers each, real skin texture. No faces or heads.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera just set down, one hand still on it; (b) the giver's hands holding it by its strap.
```

## Headline pills

About page, three tiny pictures set inside the opening statement.

### 33. Trade-in box on the counter

File name: `33-trade-in-box-on-the-counter` (add .jpg, .png or .webp). Used on: About page, inside the opening statement. Generate at 3:2.

```text
A realistic photograph, 3:2 landscape. An open cardboard box on a shop counter with an old camera and a lens sitting in crumpled paper.
SCENE: A plain brown box, flaps open at different angles, on the dark grey counter. One silver camera top shows clearly above the paper.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Box turned about 30 degrees and placed slightly left of the centre point, filling much of the middle band; plain dark counter and soft background around it.
CROP SAFETY: This photo appears very small, about 110 pixels wide, as a rounded pill inside a sentence. The pill keeps the middle 57% of the height and the middle 81% of the width. Use one bold, simple subject that reads at thumbnail size, in the middle band, with strong light and dark shapes and nothing fussy.
LIGHT: Strong soft daylight from the left so the box is light against a darker background.
COLOUR: Overall tone from about #C6C2BA at the top of the frame to about #4F4A43 at the bottom.
HEADLINE: This picture sits inside the sentence "We buy cameras people have stopped using". It only has to say: a box of old cameras arriving.
SET: One of three tiny pictures set inside a sentence. All three are simple, bold and free of people.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:2 landscape, 4800 x 3200 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a camera strap hanging over the box edge; (b) the box seen slightly from above.
```

### 34. Repair bench, loupe and screwdrivers

File name: `34-repair-bench-loupe-and-screwdrivers` (add .jpg, .png or .webp). Used on: About page, inside the opening statement. Generate at 3:2.

```text
A realistic photograph, 3:2 landscape. A magnifying loupe and three small screwdrivers on a green cutting mat.
SCENE: The repair bench downstairs. The loupe stands upright; the screwdrivers lie fanned at uneven angles. One brass gear beside them.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: The loupe sits right of the centre point, the screwdrivers pointing in from the lower left on a diagonal; clear mat around them.
CROP SAFETY: This photo appears very small, about 110 pixels wide, as a rounded pill inside a sentence. The pill keeps the middle 57% of the height and the middle 81% of the width. Use one bold, simple subject that reads at thumbnail size, in the middle band, with strong light and dark shapes and nothing fussy.
LIGHT: Warm desk lamp from the upper left, hard small highlights on the steel, dark surround.
COLOUR: Overall tone from about #B4B8B6 at the top of the frame to about #373B3B at the bottom.
HEADLINE: This picture sits inside the sentence "fix what is wrong with them on the bench downstairs". It only has to say: fine repair tools.
SET: One of three tiny pictures set inside a sentence. All three are simple, bold and free of people.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:2 landscape, 4800 x 3200 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the loupe lying on its side; (b) tweezers in place of one screwdriver.
```

### 35. Rental shelves, labelled cases

File name: `35-rental-shelves-labelled-cases` (add .jpg, .png or .webp). Used on: About page, inside the opening statement. Generate at 3:2.

```text
A realistic photograph, 3:2 landscape. Black steel shelves holding hard equipment cases with blank white tags.
SCENE: The rental room. Grey and black cases of two sizes, handles facing out, one case pulled forward and not pushed back. Tags hang at different lengths and carry no writing.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Shelves seen about 35 degrees from the left so they recede to the right; the pulled-out case sits left of the centre point in the middle band.
CROP SAFETY: This photo appears very small, about 110 pixels wide, as a rounded pill inside a sentence. The pill keeps the middle 57% of the height and the middle 81% of the width. Use one bold, simple subject that reads at thumbnail size, in the middle band, with strong light and dark shapes and nothing fussy.
LIGHT: Cool daylight from the left catching the case edges and tags, darker gaps between shelves.
COLOUR: Overall tone from about #A9AEB1 at the top of the frame to about #2E3236 at the bottom.
HEADLINE: This picture sits at the end of the sentence "Most of what we stock has already been through our hands twice". It only has to say: kit on shelves, ready to go out again.
SET: One of three tiny pictures set inside a sentence. All three are simple, bold and free of people.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:2 landscape, 4800 x 3200 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one shelf with an empty gap; (b) closer, two cases and three tags only.
```

## Renting for the first time

Rent page, the four stacked cards.

### 36. Booking calendar on the counter screen

File name: `36-booking-calendar-on-the-counter-screen` (add .jpg, .png or .webp). Used on: Rent page, first-time cards. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A tablet on a stand on the shop counter showing a month view of a booking calendar.
SCENE: The screen shows a soft grid of pale squares with a few filled in grey and two in safelight red; it is slightly out of focus and carries no readable letters or numbers. A pen and a blank paper pad lie beside the stand.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen about 35 degrees from the left and slightly above; the tablet sits right of the centre point, angled away; pen and pad lower left; cabinets blurred behind on one side.
CROP SAFETY: On computers this fills the right side of a tall card that keeps the middle 69% of the width; on phones it is shown at 4:3. Keep the subject inside the middle 60% of the width and the middle 75% of the height, a little off the centre point.
LIGHT: Cool window light from the left, the screen a soft glow, warm blur behind.
COLOUR: Overall tone from about #C9CCCB at the top of the frame to about #4A4E50 at the bottom.
SET: One of four photos that explain renting step by step. All four share the same shop and light.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a camera body on the counter in the soft foreground; (b) evening light with the screen brighter.
```

### 37. ID check at the counter, hands only

File name: `37-id-check-at-the-counter-hands-only` (add .jpg, .png or .webp). Used on: Rent page, first-time cards. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. An identity check at a shop counter: a customer's hand sliding a plastic card and a folded letter across to a staff member's hand.
SCENE: On the grey linoleum counter. The card is face down showing its plain back and the letter is folded shut, so nothing can be read. A camera case stands closed to one side.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen from the end of the counter at about 30 degrees. The card and fingertips sit left of the centre point; one arm enters from the lower right, the other from the upper left, at different angles.
CROP SAFETY: On computers this fills the right side of a tall card that keeps the middle 69% of the width; on phones it is shown at 4:3. Keep the subject inside the middle 60% of the width and the middle 75% of the height, a little off the centre point.
LIGHT: Soft daylight from the left, gentle shadows of the hands on the counter.
COLOUR: Overall tone from about #C2BFB8 at the top of the frame to about #47433D at the bottom.
SET: One of four photos that explain renting step by step. All four share the same shop and light.
PEOPLE: Two people, hands and wrists only, cropped far below the shoulders. Natural hands with five fingers each, real skin texture. No faces or heads.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the staff hand holding a pen over a blank form; (b) only the customer's hand, the card halfway across.
```

### 38. Kit check, case open on the bench

File name: `38-kit-check-case-open-on-the-bench` (add .jpg, .png or .webp). Used on: Rent page, first-time cards. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A rental kit being checked: a hard case open on the workbench with a camera switched on beside it.
SCENE: Batteries stand in a loose group, memory cards in a small tray, a clipboard with a blank ruled sheet and a pen. The camera's screen glows softly with no icons or writing.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen at about 45 degrees from the front right. The camera sits left of the centre point; the open case fills the upper right on a diagonal; batteries are grouped unevenly, one lying down.
CROP SAFETY: On computers this fills the right side of a tall card that keeps the middle 69% of the width; on phones it is shown at 4:3. Keep the subject inside the middle 60% of the width and the middle 75% of the height, a little off the centre point.
LIGHT: Lamp from the upper left, cool fill from the right, soft glow from the screen.
COLOUR: Overall tone from about #B5B9BB at the top of the frame to about #2C3033 at the bottom.
SET: One of four photos that explain renting step by step. All four share the same shop and light.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the clipboard nearer the camera and the pen on top; (b) a lens standing beside the camera with its cap off.
```

### 39. Returned cases stacked by the door

File name: `39-returned-cases-stacked-by-the-door` (add .jpg, .png or .webp). Used on: Rent page, first-time cards. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. Hard equipment cases stacked by the shop door after being returned.
SCENE: Four cases of different sizes stacked unevenly on the concrete floor just inside the open door, the top one slightly askew, a tripod bag leaning against them. Morning street light outside.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen about 30 degrees from inside the shop. The stack sits right of the centre point; the bright doorway is on the left third; the tripod bag leans across toward the lower left.
CROP SAFETY: On computers this fills the right side of a tall card that keeps the middle 69% of the width; on phones it is shown at 4:3. Keep the subject inside the middle 60% of the width and the middle 75% of the height, a little off the centre point.
LIGHT: Bright morning daylight through the door from the left, long shadows of the cases across the floor to the right.
COLOUR: Overall tone from about #BDBAB2 at the top of the frame to about #3B3933 at the bottom.
SET: One of four photos that explain renting step by step. All four share the same shop and light.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a wet umbrella leaning by the door; (b) only two cases and the tripod bag.
```

## Before and after

Repairs page, the slider.

### 40. Lens with fungus, before cleaning

File name: `40-lens-with-fungus-before-cleaning` (add .jpg, .png or .webp). Used on: Repairs page, before and after slider. Generate at 16:9.

```text
A realistic photograph, 16:9 landscape. The front of a 50mm camera lens with fungus inside the glass: fine white branching threads spreading from the edge and a milky haze over one side.
SCENE: The lens stands on its rear cap on the green cutting mat, lit from behind so the fungus threads glow. Dust on the barrel. Nothing else on the mat.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Fixed viewpoint for the pair: camera 30 degrees off the lens axis and 25 degrees above, the lens a little left of the centre point and large enough that its glass crosses the vertical middle of the frame. Bench edge on a diagonal in the upper right.
CROP SAFETY: Shown at 16:9 with a slider that wipes between the before and the after photo, slightly enlarged: the site keeps the middle 81% in both directions. The lens must cross the vertical middle of the frame so both halves of the slider show glass.
LIGHT: A small lamp behind and to the right shining through the glass, darker bench around.
COLOUR: Overall tone from about #8E8B7E at the top of the frame to about #2B2A25 at the bottom.
PAIR: This is the before photo of a before and after pair. The after photo must match it exactly: same lens, same position, same viewpoint, same light, same background. Generate this one first and use it as the reference image for the after photo.
SET: One of a pair. The two photos differ only in the glass of the lens.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) heavier fungus reaching the middle of the glass; (b) haze only, with a few threads at the rim.
```

### 41. Same lens after cleaning

File name: `41-same-lens-after-cleaning` (add .jpg, .png or .webp). Used on: Repairs page, before and after slider. Generate at 16:9.

```text
A realistic photograph, 16:9 landscape. The front of the same 50mm camera lens after cleaning: perfectly clear glass with clean coating reflections and no haze, threads or dust inside.
SCENE: The lens stands on its rear cap on the green cutting mat in exactly the same spot, lit from behind. Barrel wiped clean. Nothing else on the mat.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Fixed viewpoint for the pair: camera 30 degrees off the lens axis and 25 degrees above, the lens a little left of the centre point and large enough that its glass crosses the vertical middle of the frame. Bench edge on a diagonal in the upper right.
CROP SAFETY: Shown at 16:9 with a slider that wipes between the before and the after photo, slightly enlarged: the site keeps the middle 81% in both directions. The lens must cross the vertical middle of the frame so both halves of the slider show glass.
LIGHT: A small lamp behind and to the right shining through the glass, darker bench around.
COLOUR: Overall tone from about #C3C8CB at the top of the frame to about #30363A at the bottom.
PAIR: This is the after photo of a before and after pair. It must match the before photo exactly: same lens, position, viewpoint, light and background. Only the glass changes, from fungus and haze to clean. Use the before photo as the reference image.
SET: One of a pair. The two photos differ only in the glass of the lens.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a stronger purple coating reflection; (b) the aperture closed two stops so the blades show through the clean glass.
```

## The team

About page. Nobody shows their face.

### 42. Nadia at the counter, back to camera

File name: `42-nadia-at-the-counter-back-to-camera` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4.

```text
A realistic photograph, 3:4 portrait. A woman standing at the shop counter with her back to the camera, sorting cameras that have just come in.
SCENE: She has short natural black hair, a dark green work shirt with the sleeves pushed up, and brown skin. Three cameras and an open box are on the counter in front of her; the cabinets glow beyond.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: She stands left of the centre line, turned a little so one shoulder is nearer; the counter runs away on a diagonal to the right; the box and cameras are grouped unevenly.
CROP SAFETY: Shown as a tall 3:4 tile, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep the person's back, shoulders and hands inside that area, a little off the centre line.
LIGHT: Cool window light from the left on her shoulder and sleeve, warm cabinet light beyond.
COLOUR: Overall tone from about #BFBAB1 at the top of the frame to about #433E37 at the bottom.
SET: One of four photos of the people who work in the shop. In all four the person is busy with their work and their face is never visible.
PEOPLE: One adult, seen from behind from the hips up. Only the back of her head, her shoulders, back and forearms show. No face, no profile, no reflection of her face in the glass.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) she lifts one camera to look at its base; (b) a wider view with more of the shop floor.
```

### 43. Tomasz at the bench, head down over a shutter

File name: `43-tomasz-at-the-bench-head-down-over-a-shutter` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4.

```text
A realistic photograph, 3:4 portrait. A technician bent over a camera shutter at the repair bench, seen from behind his right shoulder.
SCENE: He has short grey-brown hair, a navy apron over a pale shirt, and holds fine tweezers in one hand and a small screwdriver in the other. The opened camera sits on the green mat under the desk lamp.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Over-the-shoulder view from behind and above, about 40 degrees off the line of the bench. His shoulder and the back of his head fill the upper right, out of focus; his hands and the camera sit left of the centre line, sharp. The lamp arm crosses the top left corner.
CROP SAFETY: Shown as a tall 3:4 tile, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep the person's back, shoulders and hands inside that area, a little off the centre line.
LIGHT: One warm pool from the desk lamp on his hands and the mechanism, the room dark behind.
COLOUR: Overall tone from about #B3B6B5 at the top of the frame to about #2E3231 at the bottom.
SET: One of four photos of the people who work in the shop. In all four the person is busy with their work and their face is never visible.
PEOPLE: One adult, seen from behind and above. Only the back of his head, one shoulder and his hands show. No face or profile is visible; it is completely turned away and hidden. Natural hands with five fingers each.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) he holds a loupe to the mechanism with his head even lower; (b) closer on the hands with the shoulder only a dark shape.
```

### 44. Priya packing a case, hands and shoulders

File name: `44-priya-packing-a-case-hands-and-shoulders` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4.

```text
A realistic photograph, 3:4 portrait. A woman packing a rental case, seen from the shoulders down.
SCENE: She wears a charcoal jumper and has a thin silver bracelet. She lowers a lens into a foam cut-out in an open hard case on the black shelf unit; a blank white tag hangs from the case handle.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seen from her left side at about 40 degrees. Her arms and hands sit right of the centre line; the open case runs on a diagonal to the lower left; shelves blur behind on one side.
CROP SAFETY: Shown as a tall 3:4 tile, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep the person's back, shoulders and hands inside that area, a little off the centre line.
LIGHT: Cool daylight from the left on her hands and sleeve, soft shadow inside the case.
COLOUR: Overall tone from about #B8B3B8 at the top of the frame to about #332F35 at the bottom.
SET: One of four photos of the people who work in the shop. In all four the person is busy with their work and their face is never visible.
PEOPLE: One adult, cropped at the shoulders so only her upper arms, forearms and hands show. No face, chin or head. Natural hands with five fingers each.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) she closes one latch with her thumb; (b) she ties the tag to the handle.
```

### 45. Callum under red safelight, from behind

File name: `45-callum-under-red-safelight-from-behind` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4.

```text
A realistic photograph, 3:4 portrait. A man working in a darkroom under red safelight, seen from behind, lifting a sheet of photo paper from a tray with tongs.
SCENE: A small darkroom with three trays in a sink, an enlarger to one side and strips of film hanging on a line. He wears a dark t-shirt and has short hair. The paper is still blank white.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: He stands right of the centre line with his back to the camera, one arm out over the trays to the left; the hanging film strips cross the upper left; the sink runs away on a diagonal.
CROP SAFETY: Shown as a tall 3:4 tile, slightly enlarged so the photo can drift under the cursor: the site keeps the middle 81% in both directions. Keep the person's back, shoulders and hands inside that area, a little off the centre line.
LIGHT: Only red safelight from above and left, so the whole picture is deep red and near-black with soft detail in the shadows. This is the one photo where red is the main colour.
COLOUR: Overall tone from about #B68E86 at the top of the frame to about #3A2522 at the bottom.
SET: One of four photos of the people who work in the shop. In all four the person is busy with their work and their face is never visible.
PEOPLE: One adult, seen from behind from the waist up. Only the back of his head, his shoulders and one arm show. No face, no profile.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) he is hanging a strip of film on the line with both hands raised; (b) seen from further back through the darkroom doorway.
```

## Wide photos between sections

One photo each for the Shop page (inside the dark trade-in section), Rent, Repairs and Contact.

### 46. Drawer of old cameras on the counter

File name: `46-drawer-of-old-cameras-on-the-counter` (add .jpg, .png or .webp). Used on: Shop page, trade-in section. Generate at 4:3.

```text
A realistic photograph, 4:3 landscape. A worn wooden drawer from a home dresser, carried into a camera shop and set on the counter for a trade-in valuation, crammed with old cameras.
SCENE: A scuffed black 1970s SLR with its cap on, a silver compact, a folding camera half open on its bellows, a light meter, two film canisters with plain labels, a knot of leather straps, a dead flash. Dust in the corners, a loose lens hood.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: From the customer side, about 40 degrees down. The drawer turned 20 degrees, left of the centre point, its far corner running out of frame; clear counter on the right third. Cameras at mixed angles, one strap spilling over the edge.
CROP SAFETY: Shown at 4:3 in a near-black section, keeping the middle 81% both ways. Keep the drawer inside the middle 60% of width and height, off the centre point; darks rich but detailed.
LIGHT: Warm cabinet light from behind left, soft cool window fill, deep soft shadow at the drawer front.
COLOUR: Overall tone from about #9C9A94 at the top of the frame to about #2E2C29 at the bottom.
SET: The trade-in picture on the shop page; same shop and light as the set.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a loupe and a cloth tape measure beside the drawer; (b) closer, the folding camera sharpest.
```

### 47. Kit case leaving through the door, from behind

File name: `47-kit-case-leaving-through-the-door-from-behind` (add .jpg, .png or .webp). Used on: Rent page, wide photo between sections. Generate at 21:9.

```text
A realistic photograph, 21:9 ultra-wide landscape. A renter wheeling a hard black rolling kit case out of the shop's open front door onto the street on a bright morning, seen from inside and from behind.
SCENE: Mid-stride on the step, one hand on the case handle, a tripod bag on the other shoulder. Outside, pavement and opposite brick bright; inside, the counter end and returned cases in shadow.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Hip height from the far end of the counter, 30 degrees to the doorway so the frame runs on a diagonal. Doorway and person slightly left of the centre point; dark interior at the left edge, shelving on the right third. The case tilted on its wheels.
CROP SAFETY: On computers a 21:9 band that keeps the middle 81% both ways; phones cut it to 4:3, keeping only the middle 46% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, with calm surroundings out to both sides.
LIGHT: Cool daylight pouring through the door, interior two stops darker; a soft rim on shoulders and case, detail held.
COLOUR: Overall tone from about #C4C2BC at the top of the frame to about #4A4743 at the bottom.
SET: One of four wide photos between sections; the moment kit leaves the shop.
PEOPLE: One person seen only from behind, cropped at the shoulders or head turned fully away. Dark work jacket, jeans, worn trainers, five natural fingers. No face or profile.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 21:9 ultra-wide landscape (2:1 if 21:9 is not offered), 6048 x 2592 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a smaller case stacked on top with a light stand strapped on; (b) the door swinging shut, only case wheels and bright doorway sharp.
```

### 48. Repair room downstairs, bench lamp on

File name: `48-repair-room-downstairs-bench-lamp-on` (add .jpg, .png or .webp). Used on: Repairs page, wide photo under the title. Generate at 21:9.

```text
A realistic photograph, 21:9 ultra-wide landscape. The small repair room under the shop, seen across the oak workbench, desk lamp lit over a half-dismantled camera.
SCENE: No one at the bench. On the green mat: a 35mm SLR with its top plate off, a tray of tiny screws, spanner wrenches, a blower, a loupe. Behind: small wooden drawers with brass pulls, a grey shutter tester with a dark blank screen, a collimator. Far right, a darkroom door ajar with faint red safelight.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Seated height, 30 degrees across the bench so its edge runs on a diagonal. Lamp pool and camera slightly left of the centre point; the room falls into shadow both sides. Tools at mixed angles, never in rows.
CROP SAFETY: On computers a 21:9 band that keeps the middle 81% both ways; phones cut it to 4:3, keeping only the middle 46% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, with calm surroundings out to both sides.
LIGHT: The lamp is the main light: a warm close pool, soft falloff into brown shadow; a little cool light down the stairs at far left. The safelight is the one red accent.
COLOUR: Overall tone from about #8F8A80 at the top of the frame to about #2A2824 at the bottom.
SET: One of four wide photos between sections. Same room as photos 31 and 34; use one as a reference.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 21:9 ultra-wide landscape (2:1 if 21:9 is not offered), 6048 x 2592 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) lamp swung lower, a tighter pool; (b) darkroom door shut, only the lamp.
```

### 49. Side street walk from the station, morning

File name: `49-side-street-walk-from-the-station-morning` (add .jpg, .png or .webp). Used on: Contact page, wide photo under the title. Generate at 21:9.

```text
A realistic photograph, 21:9 ultra-wide landscape. A quiet cobbled side street in Shoreditch early on a weekday, on the walk from the station to the shop. Outdoors; the shop itself is not shown.
SCENE: Victorian yellow-brick warehouses with sash windows, a brick railway arch with its shutter down, wet granite setts after rain, a few iron bollards, one young plane tree. Shopfronts painted plain dark with nothing written. No cars.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Pavement height, the street curving away left on a diagonal. The arch takes the right third, the brightest wet cobbles sit slightly left of the centre point, the far end fades into haze. Bollards and windows unevenly spaced.
CROP SAFETY: On computers a 21:9 band that keeps the middle 81% both ways; phones cut it to 4:3, keeping only the middle 46% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, with calm surroundings out to both sides.
LIGHT: Low cool sun after rain catching the wet setts and upper windows; street level in soft blue shadow.
COLOUR: Overall tone from about #C7C9C6 at the top of the frame to about #4F5254 at the bottom.
SET: One of four wide photos between sections; same colour, grain and contrast as the shop photos.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 21:9 ultra-wide landscape (2:1 if 21:9 is not offered), 6048 x 2592 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact, street signs, house numbers, graffiti, posters, number plates.
VARIATIONS: (a) light drizzle, puddles between the setts; (b) a black cargo bike against the brick, no rider, blank box.
```


## Link preview

The picture apps show when someone shares the site.

### 50. Link preview picture

File name: `50-share-image` (add .jpg, .png or .webp). Used on: Link previews. Generate at 1.91:1.

```text
A realistic photograph, 1.91:1 wide landscape (generate at 2:1 or 16:9 if 1.91:1 is not offered). A chrome 35mm rangefinder camera on the shop counter with the camera shop soft behind it.
SCENE: The camera sits on the dark grey linoleum counter with its strap trailing. Behind it, out of focus, the warm glass cabinets and the cool window.
PLACE: Blumeberg Camera Works, a narrow independent camera shop on Redchurch Street, Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, tall steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, adjustable desk lamp, small wooden drawers. Keep these materials and this light identical across the set.
COMPOSITION: Camera turned about 35 degrees and placed right of the centre point; the left half is soft shop background with the cabinets receding on a diagonal.
CROP SAFETY: This is the picture shown when a link to the site is shared. Most apps show it whole at about 1.91:1; some crop it to a square that keeps the middle 52% of the width. Keep the camera inside that middle area, off the centre point, with calm background on both sides.
LIGHT: Cool window light from the left on the camera, warm cabinet glow behind.
COLOUR: Overall tone from about #C9CBC7 at the top of the frame to about #4B4E50 at the bottom.
SET: A single photo that stands for the whole shop.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take for a shop they know well. Full-frame camera, prime lens, real depth of field. Window light from one side with a little warm tungsten, soft falloff into real shadow. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, gentle highlights, shadows that hold detail, fine grain like ISO 400 colour negative film. Honest wear everywhere: brassing, fine scratches, dust in crevices, a fingerprint on glass.
REALISM: Believable as an unretouched photograph with no sign of being generated. No plastic, waxy or airbrushed surfaces, glowing edges, HDR halos, oversharpening, teal and orange grade or fake bokeh discs. Every dial, ring, screw, lug and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way, depth of field is optically right. Engraving on equipment stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1.91:1 wide landscape (generate at 2:1 or 16:9 if 1.91:1 is not offered), 2400 x 1260 pixels or the largest size offered, highest quality setting, no compression artefacts.
AVOID: text, letters, numbers, signage, logos, watermarks, corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, plastic sheen, oversaturation, HDR, lens flare, heavy vignette, tilted verticals, faces, blurred faces, portraits, extra or fused fingers, warped hands, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) dusk, with the cabinets brighter than the window; (b) a second camera very soft in the far background.
```
