# Blumeberg Camera Works: image prompts

One prompt for each of the 80 pictures the site uses: 79 on the pages and one link preview picture (photo 80). Every prompt stands alone, so you can paste any single one into an image generator. Each is under 4,000 characters.

This file is written by `tools/build-prompts.py` from `tools/photo-list.json`; change the list, not this file.

## State of the photos

| | Photos | How many |
|---|---|---|
| **New**: the site has no photo here yet | none | 0 |
| **Replace**: the photo on the site works, but something in it is off | 10, 34, 55, 73, 78 | 5 |
| **Fine**: the photo on the site fits; remake only if you want a fresh set | 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 74, 75, 76, 77, 79, 80 | 75 |

If you keep a photo that is already on the site, use it as the reference image where a prompt asks for that photo's number.

Why these 5 are worth replacing:

- **10. Nikon FM2n top plate, shutter dial and advance lever**: some numbers on the dial are wrong (1200, two 60s).
- **34. Planar 50mm from the side, focus ring**: the lens looks longer than the one in the other two photos.
- **55. Nadia at the counter, back to camera**: part of the face still shows.
- **73. 2014, twenty cameras on a market table**: the seller should be Nadia, and there are far more than twenty cameras.
- **78. Callum under red safelight, from behind**: part of the face still shows.

## Batches

Make each batch in one sitting, with the same tool and the same settings, so its photos match.

| Batch | Photos | What must match |
|---|---|---|
| 1. The shop, full screen | 1 to 2 | The same building inside and out: dark painted shopfront, plaster, oak counter, steel cabinets. Make photo 1 first and keep it as the look of the whole shop. |
| 2. 35mm film cameras | 3 to 11 | Three cameras, three photos each. The three photos of a camera must show the very same body: same colour, same lens, same wear. |
| 3. Medium format cameras | 12 to 20 | Three cameras, three photos each, mostly on the oak bench. The three photos of a camera must show the very same body and lens. |
| 4. Digital bodies and the Canon | 21 to 29 | Three cameras, three photos each. The three photos of a camera must show the very same body and wear. |
| 5. Instant camera and lenses | 30 to 38 | One camera and two lenses, three photos each. The three photos of an item must show the very same item. |
| 6. Rental cameras | 39 to 44 | Same shop, same daylight from the left, working kit that is clean but used. Each picture shows exactly what the kit list on the Rent page says. |
| 7. Rental lenses and lights | 45 to 48 | Same shop and light as the rental cameras. The number of lenses or lights must match the kit list. |
| 8. At the counter by day | 49 to 55 | One counter, one window on the left, the same cabinets behind. |
| 9. The rental room | 56 to 61 | The same black steel shelves, black hard cases and blank white tags. |
| 10. The repair bench | 62 to 65 | One basement room: oak bench, green mat, green desk lamp, wooden drawers. |
| 11. One Olympus, ten working days | 66 to 70 | The same Olympus OM-1 goes through all five steps of a repair. Use the first photo as the reference for the other four. |
| 12. Fungus, before and after | 71 to 72 | Two photos that must line up exactly. Make the before photo first and edit it into the after photo. |
| 13. The shop through the years | 73 to 78 | The timeline on the About page, plus the darkroom portrait. The darkroom in the two darkroom photos is the same room, once in white light and once in red. |
| 14. Street and link preview | 79 to 80 | Same morning light and colour as the shop photos. |

## File names

Save each picture under its number followed by the name shown above its prompt, for example `9-nikon-fm2n-black-with-50mm.jpg`. The numbers run from 1 to 80 with no gaps, in batch order. PNG, JPG and WebP all work. Put them in one folder and run `python3 tools/make-photos.py <folder>` (see the README). The script goes by the name, so files that still carry a number from the old list of 50 land in the right place too; a bare number such as `9.png` is read as a number from this list.

## Every camera shows only itself

Each of the 12 items in the shop has a window with three photos: the main photo and two more of the very same item. Nothing else goes in there. For each item, make or pick the main photo first, attach it as the reference image for the other two, and throw away any result that turns into another model.

## How the pictures are cropped

Every photo is drawn about a quarter larger than its frame so it can drift under the cursor, and many are shown in more than one shape. These numbers were measured on the current site.

| Set | Generate at | Tightest crop on the site |
|---|---|---|
| Home page background (1) | 16:9 | Phones keep the middle 26% of the width, softly blurred. |
| About opening picture (2) | 16:9 | Phones keep the middle 21% of the width. |
| Main photo of each shop item (3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36) | 1:1 | Tile keeps the middle 65% of the width; view window keeps the middle 58% of the height; the moving pill keeps the middle 38% of the height. |
| Second and third photo of each shop item (4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25, 26, 28, 29, 31, 32, 34, 35, 37, 38) | 4:3, 4:5 or 1:1 | About the middle 77% both ways; the pill keeps the middle 51% of the height. |
| Rental kit (39, 40, 41, 42, 43, 44, 45, 46, 47, 48) | 1:1 | Tile keeps the middle 65% of the width; home page cards the middle 74% of the height. |
| Services (49, 50, 56, 63) | 4:3 | Closed panel keeps the middle 19% of the width; phones keep the middle 39% of the height. |
| Headline pills (51, 57, 64) | 3:2 | Middle 57% of the height, about 110 pixels wide. No people. |
| First-time rental steps (53, 54, 58, 59) | 4:3 | Phones keep the middle 42% of the width. |
| Repair steps (66, 67, 68, 69, 70) | 4:3 | Middle 77% both ways, shown small. |
| Before and after (71, 72) | 16:9 | Middle 74% of the height. The two must line up. |
| Timeline (73, 74, 75, 76, 77) | 4:3 | Middle 77% both ways. |
| Team (55, 60, 65, 78) | 3:4 | Middle 74% of the height on phones. |
| Trade-in drawer (52) | 4:3 | Middle 75% both ways, inside a dark section. |
| Wide photos between sections (61, 62, 79) | 21:9 | Phones keep the middle 48% of the width. |
| Link preview (80) | 1.91:1 | Some apps keep only the middle 52% of the width. |

Keep the subject in the middle half of the frame, a little off the centre point, and let plain surroundings run out to the edges.

## No symmetry

Every prompt has its own COMPOSITION line with an off-axis angle and uneven grouping. If a result comes back centred, mirrored or lined up in a tidy row, make it again.

## People

12 of the 80 photos (15%) include people: 5, 11, 50, 54, 55, 60, 61, 65, 66, 70, 73, 78. They are busy with something, seen from behind or cropped at the shoulders. No face shows in any of them, not even a blurred one or part of a profile.

## Rules for the edges

Every picture must fill its canvas to all four edges: no border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture. The site adds its own white print border. A generator that stamps its own mark in a corner cannot be stopped by a prompt: generate again or use another tool, and do not save that file. If plain borders keep appearing, the photo script can be made to trim them.

## Tips

1. Use a new seed for every picture that has no reference image, so angles and props do not repeat.
2. Generate at the largest size offered; the script makes the smaller files. In Midjourney add `--ar` with the ratio (for example `--ar 1:1`), `--style raw`, and `--no watermark, border`.
3. The two variations at the end of each prompt are optional. Use one when the first result looks too plain or too close to another picture.
4. Throw away anything with warped dials, melted screws, odd hands or invented writing.

## All pictures

| No. | File name | Shape | Used on | State |
|---|---|---|---|---|
| 1 | `1-shop-floor-at-dusk-counter-and-glass-cabinets` | 16:9 | Home page, full-screen background | On the site, fine |
| 2 | `2-the-shop-front-on-redchurch-street-at-opening-time` | 16:9 | About page, opening picture that grows from an arch to full screen | On the site, fine |
| 3 | `3-leica-m6-chrome-three-quarter-view` | 1:1 | Shop tile, first photo in the Leica M6 window, home page cards | On the site, fine |
| 4 | `4-m6-top-plate-shutter-dial` | 4:3 | Leica M6 window | On the site, fine |
| 5 | `5-m6-in-hand-on-redchurch-street` | 4:5 | Leica M6 window | On the site, fine |
| 6 | `6-contax-t2-titanium-front` | 1:1 | Shop tile, first photo in the Contax T2 window, home page cards | On the site, fine |
| 7 | `7-t2-lens-extended` | 4:3 | Contax T2 window | On the site, fine |
| 8 | `8-contax-t2-from-behind-with-three-test-rolls` | 4:3 | Contax T2 window | On the site, fine |
| 9 | `9-nikon-fm2n-black-with-50mm` | 1:1 | Shop tile, first photo in the Nikon FM2n window, home page cards | On the site, fine |
| 10 | `10-nikon-fm2n-top-plate-shutter-dial-and-advance-lever` | 4:3 | Nikon FM2n window | Replace |
| 11 | `11-nikon-fm2n-in-hand-winding-on-the-film` | 4:5 | Nikon FM2n window | On the site, fine |
| 12 | `12-hasselblad-500c-m-with-waist-level-finder` | 1:1 | Shop tile, first photo in the Hasselblad 500C/M window, home page cards | On the site, fine |
| 13 | `13-hasselblad-finder-open-from-above` | 1:1 | Hasselblad 500C/M window | On the site, fine |
| 14 | `14-hasselblad-with-the-film-back-taken-off` | 4:3 | Hasselblad 500C/M window | On the site, fine |
| 15 | `15-pentax-67-ii-on-a-wooden-bench` | 1:1 | Shop tile, first photo in the Pentax 67 II window, home page cards | On the site, fine |
| 16 | `16-pentax-67-ii-with-the-lens-off-mirror-visible` | 4:3 | Pentax 67 II window | On the site, fine |
| 17 | `17-pentax-67-ii-from-above-prism-and-controls` | 4:3 | Pentax 67 II window | On the site, fine |
| 18 | `18-rolleiflex-2-8f-twin-lenses-front` | 1:1 | Shop tile, first photo in the Rolleiflex 2.8F window, home page cards | On the site, fine |
| 19 | `19-rolleiflex-from-above-focusing-screen-glowing` | 1:1 | Rolleiflex 2.8F window | On the site, fine |
| 20 | `20-rolleiflex-side-view-crank-and-new-leatherette` | 4:3 | Rolleiflex 2.8F window | On the site, fine |
| 21 | `21-fujifilm-x100v-silver-on-grey-card` | 1:1 | Shop tile, first photo in the Fujifilm X100V window, home page cards | On the site, fine |
| 22 | `22-x100v-from-behind-screen-and-dials` | 4:3 | Fujifilm X100V window | On the site, fine |
| 23 | `23-x100v-with-its-box-two-batteries-and-lens-hood` | 4:3 | Fujifilm X100V window | On the site, fine |
| 24 | `24-sony-a7-iii-body-only-rear-screen-lit` | 1:1 | Shop tile, first photo in the Sony A7 III window, home page cards | On the site, fine |
| 25 | `25-sony-a7-iii-from-the-front-sensor-showing` | 4:3 | Sony A7 III window | On the site, fine |
| 26 | `26-sony-a7-iii-grip-light-wear-close-up` | 4:3 | Sony A7 III window | On the site, fine |
| 27 | `27-canon-ae-1-program-on-a-shelf-of-film` | 1:1 | Shop tile, first photo in the Canon AE-1 Program window, home page cards | On the site, fine |
| 28 | `28-canon-ae-1-program-with-the-back-open-new-seals` | 4:3 | Canon AE-1 Program window | On the site, fine |
| 29 | `29-canon-ae-1-program-from-above-dials-and-50mm-lens` | 4:3 | Canon AE-1 Program window | On the site, fine |
| 30 | `30-polaroid-sx-70-folded-open-side` | 1:1 | Shop tile, first photo in the Polaroid SX-70 window, home page cards | On the site, fine |
| 31 | `31-polaroid-sx-70-folded-flat` | 4:3 | Polaroid SX-70 window | On the site, fine |
| 32 | `32-polaroid-sx-70-lens-and-bellows-close-up` | 4:3 | Polaroid SX-70 window | On the site, fine |
| 33 | `33-zeiss-planar-50mm-front-element-catching-light` | 1:1 | Shop tile, first photo in the Zeiss Planar 50mm f/1.4 window, home page cards | On the site, fine |
| 34 | `34-planar-50mm-from-the-side-focus-ring` | 4:3 | Zeiss Planar 50mm f/1.4 window | Replace |
| 35 | `35-planar-50mm-rear-mount-and-clean-glass` | 4:3 | Zeiss Planar 50mm f/1.4 window | On the site, fine |
| 36 | `36-helios-44-2-aperture-blades-visible` | 1:1 | Shop tile, first photo in the Helios 44-2 window, home page cards | On the site, fine |
| 37 | `37-helios-44-2-from-the-side-worn-focus-ring` | 4:3 | Helios 44-2 window | On the site, fine |
| 38 | `38-helios-44-2-with-its-mount-adapter` | 4:3 | Helios 44-2 window | On the site, fine |
| 39 | `39-sony-fx3-rigged-in-a-cage` | 1:1 | Rent tile, home page cards | On the site, fine |
| 40 | `40-canon-c70-on-a-shoulder-rig` | 1:1 | Rent tile, home page cards | On the site, fine |
| 41 | `41-pocket-6k-with-ssd-attached` | 1:1 | Rent tile, home page cards | On the site, fine |
| 42 | `42-eos-r5-with-grip` | 1:1 | Rent tile, home page cards | On the site, fine |
| 43 | `43-gfx100s-on-a-tripod-head` | 1:1 | Rent tile, home page cards | On the site, fine |
| 44 | `44-rental-leica-with-film-rolls` | 1:1 | Rent tile, home page cards | On the site, fine |
| 45 | `45-four-cinema-primes-in-a-foam-case` | 1:1 | Rent tile | On the site, fine |
| 46 | `46-sigma-cine-primes-lined-up` | 1:1 | Rent tile | On the site, fine |
| 47 | `47-aputure-600d-with-softbox-open` | 1:1 | Rent tile | On the site, fine |
| 48 | `48-four-colour-tubes-leaning-on-a-wall` | 1:1 | Rent tile | On the site, fine |
| 49 | `49-glass-cabinet-of-film-bodies` | 4:3 | About page, services panels | On the site, fine |
| 50 | `50-hands-passing-a-camera-over-the-counter` | 4:3 | About page, services panels | On the site, fine |
| 51 | `51-trade-in-box-on-the-counter` | 3:2 | About page, inside the opening statement | On the site, fine |
| 52 | `52-drawer-of-old-cameras-on-the-counter` | 4:3 | Shop page, trade-in section | On the site, fine |
| 53 | `53-booking-calendar-on-the-counter-screen` | 4:3 | Rent page, first-time steps | On the site, fine |
| 54 | `54-id-check-at-the-counter-hands-only` | 4:3 | Rent page, first-time steps | On the site, fine |
| 55 | `55-nadia-at-the-counter-back-to-camera` | 3:4 | About page, team | Replace |
| 56 | `56-cinema-kit-laid-out-on-a-grey-blanket` | 4:3 | About page, services panels | On the site, fine |
| 57 | `57-rental-shelves-labelled-cases` | 3:2 | About page, inside the opening statement | On the site, fine |
| 58 | `58-kit-check-case-open-on-the-bench` | 4:3 | Rent page, first-time steps | On the site, fine |
| 59 | `59-returned-cases-stacked-by-the-door` | 4:3 | Rent page, first-time steps | On the site, fine |
| 60 | `60-priya-packing-a-case-hands-and-shoulders` | 3:4 | About page, team | On the site, fine |
| 61 | `61-kit-case-leaving-through-the-door-from-behind` | 21:9 | Rent page, wide photo between sections | On the site, fine |
| 62 | `62-repair-room-downstairs-bench-lamp-on` | 21:9 | Repairs page, wide photo under the title | On the site, fine |
| 63 | `63-open-shutter-assembly-under-a-lamp` | 4:3 | About page, services panels | On the site, fine |
| 64 | `64-repair-bench-loupe-and-screwdrivers` | 3:2 | About page, inside the opening statement | On the site, fine |
| 65 | `65-tomasz-at-the-bench-head-down-over-a-shutter` | 3:4 | About page, team | On the site, fine |
| 66 | `66-an-olympus-on-the-counter-for-a-free-assessment` | 4:3 | Repairs page, ten working days | On the site, fine |
| 67 | `67-the-olympus-with-its-repair-ticket-tied-on` | 4:3 | Repairs page, ten working days | On the site, fine |
| 68 | `68-the-olympus-opened-on-the-bench-top-plate-off` | 4:3 | Repairs page, ten working days | On the site, fine |
| 69 | `69-a-test-roll-drying-in-the-darkroom` | 4:3 | Repairs page, ten working days | On the site, fine |
| 70 | `70-the-olympus-handed-back-in-a-paper-bag` | 4:3 | Repairs page, ten working days | On the site, fine |
| 71 | `71-lens-with-fungus-before-cleaning` | 16:9 | Repairs page, before and after slider | On the site, fine |
| 72 | `72-same-lens-after-cleaning` | 16:9 | Repairs page, before and after slider | On the site, fine |
| 73 | `73-2014-twenty-cameras-on-a-market-table` | 4:3 | About page, timeline | Replace |
| 74 | `74-2016-the-empty-shop-with-keys-on-the-counter` | 4:3 | About page, timeline | On the site, fine |
| 75 | `75-2019-two-cupboards-of-cinema-kit` | 4:3 | About page, timeline | On the site, fine |
| 76 | `76-2022-the-new-darkroom-with-the-light-on` | 4:3 | About page, timeline | On the site, fine |
| 77 | `77-2026-three-repair-benches-after-hours` | 4:3 | About page, timeline | On the site, fine |
| 78 | `78-callum-under-red-safelight-from-behind` | 3:4 | About page, team | Replace |
| 79 | `79-side-street-walk-from-the-station-morning` | 21:9 | Contact page, wide photo under the title | On the site, fine |
| 80 | `80-share-image` | 1.91:1 | Link previews | On the site, fine |

# Batch 1: The shop, full screen (photos 1 to 2)

The same building inside and out: dark painted shopfront, plaster, oak counter, steel cabinets. Make photo 1 first and keep it as the look of the whole shop.

### 1. Shop floor at dusk, counter and glass cabinets

File name: `1-shop-floor-at-dusk-counter-and-glass-cabinets` (add .jpg, .png or .webp). Used on: Home page, full-screen background. Generate at 16:9. State: on the site, fine.

```text
A realistic photograph, 16:9 landscape. The shop floor of a small camera shop at dusk, seen from just inside the door: the long counter running away on the right, tall glass cabinets glowing warm on the left, shelves fading into the back.
SCENE: Closing time. Cabinet strip lights on, the last blue daylight in the window, a desk lamp lit at the far end of the counter. A stool pulled out at an angle, a cloth left on the counter.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera at chest height, turned about 25 degrees off the line of the counter so the room recedes on a diagonal. The cabinets take the left 40% and the counter the right 45%, unevenly; the brightest area is left of centre. Nothing important in the exact middle.
CROP SAFETY: Full-screen background of the home page, softly blurred behind a very large word and a 3D camera, so it works as tone and light, not detail. Phones show only the middle 26% of the width: keep that band calm (soft glow, floor, a cabinet edge).
LIGHT: Dusk. Cool blue window light from the left, warm cabinet strip lights and one desk lamp. Overall mid to light tones so dark text stays readable on top.
COLOUR: From about #B9BDB8 at the top of the frame to about #5E625F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a rainy evening with wet reflections of the street in the window glass; (b) the same view ten minutes earlier with more daylight and the lamp not yet on.
```

### 2. The shop front on Redchurch Street at opening time

File name: `2-the-shop-front-on-redchurch-street-at-opening-time` (add .jpg, .png or .webp). Used on: About page, opening picture that grows from an arch to full screen. Generate at 16:9. State: on the site, fine.

```text
A realistic photograph, 16:9 landscape. The front of a small camera shop on a narrow east London street at opening time, with the door propped open.
SCENE: A Victorian brick terrace with a dark-painted timber shopfront, one large window showing cameras on stepped shelves, a recessed doorway with a worn stone step, a drain pipe. The fascia board above the window is plain dark paint with no lettering at all. Pavement still damp, the neighbouring shutter half down.
PLACE: Outdoors in Shoreditch, east London: Victorian yellow-brown brick, dark painted timber shopfronts with nothing written on them, worn stone and wet pavement.
COMPOSITION: Taken from across the narrow street, about 20 degrees off square so the shopfront recedes slightly to the right. The open door sits just left of the centre line; the window takes the right side. More pavement than sky.
CROP SAFETY: Opens small, then fills the screen. Phones keep only the middle 21% of the width. The whole open doorway and its step must sit inside that band, slightly left of the centre line.
LIGHT: Early morning, soft low sun from the left raking across the brick, warm light spilling out of the doorway, cool shade on the pavement.
COLOUR: From about #BDBFBA at the top of the frame to about #34383A at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) overcast flat light with the interior glowing more strongly; (b) low winter sun with a long shadow of a street lamp crossing the pavement.
```

# Batch 2: 35mm film cameras (photos 3 to 11)

Three cameras, three photos each. The three photos of a camera must show the very same body: same colour, same lens, same wear.

### 3. Leica M6, chrome, three quarter view

File name: `3-leica-m6-chrome-three-quarter-view` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Leica M6 window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Leica M6 35mm rangefinder camera in silver chrome with black body covering and a compact 50mm lens, in a three quarter view from the front left and slightly above.
IDENTITY: This is a chrome Leica M6 rangefinder: flat top plate with three windows along the front, small round red badge, no prism hump, silver 50mm lens, black vulcanite. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the dark grey linoleum counter top, on a folded grey lens cloth. A lens cap lies a hand's width away. Cabinet glass far behind, out of focus.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 35 degrees, body a little right of the centre point, lens pointing to the lower left. The cap and cloth edge break the space on one side only.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Cool window light from the left, a soft warm kick from the cabinet lights on the far edge of the top plate.
COLOUR: From about #C9CBC7 at the top of the frame to about #4B4E50 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the strap attached and trailing out of frame to the right; (b) a lower camera angle, almost level with the top plate.
```

### 4. M6 top plate, shutter dial

File name: `4-m6-top-plate-shutter-dial` (add .jpg, .png or .webp). Used on: Leica M6 window. Generate at 4:3. State: on the site, fine. Attach photo 3 as the reference image.

```text
A realistic photograph, 4:3 landscape. A close view from above of the top plate of a chrome Leica M6: the shutter speed dial, the film advance lever, the shutter release and the small frame counter window.
IDENTITY: This is a chrome Leica M6 rangefinder: flat top plate with three windows along the front, small round red badge, no prism hump, silver 50mm lens, black vulcanite. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 3, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: Fine brushing in the chrome, tiny scratches, a little brass showing on the edges, a speck of dust by the dial. The dial is turned so most of its numbers fall into shadow and blur.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: The top plate runs across the frame on a diagonal from lower left to upper right; the dial sits right of the centre point; the lever points off toward a corner.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Raking window light from the left, bright edge on the lever, soft shadow under the dial.
COLOUR: From about #D4D5D1 at the top of the frame to about #6A6D6E at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the advance lever pulled out; (b) a slightly wider view that includes the rewind crank.
```

### 5. M6 in hand on Redchurch Street

File name: `5-m6-in-hand-on-redchurch-street` (add .jpg, .png or .webp). Used on: Leica M6 window. Generate at 4:5. State: on the site, fine. Attach photo 3 as the reference image.

```text
A realistic photograph, 4:5 portrait. A chrome Leica M6 held in two hands at chest height on a Shoreditch street.
IDENTITY: This is a chrome Leica M6 rangefinder: flat top plate with three windows along the front, small round red badge, no prism hump, silver 50mm lens, black vulcanite. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 3, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: Outside on Redchurch Street: soft out-of-focus brick, a dark shopfront and a pale sky behind. The person wears a dark wool coat; one thumb rests on the advance lever. Short clean nails, real skin with fine lines.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Hands and camera sit right of the centre line, the body turned about 30 degrees, coat filling the lower left. The street recedes on the left.
CROP SAFETY: Shown large in the view window, keeping the middle 80% both ways. Keep the camera and both hands inside the middle 60% of the frame, a little off the centre point.
LIGHT: Overcast London daylight, soft and even, a little brighter from the left.
COLOUR: From about #A9AFAE at the top of the frame to about #3C4143 at the bottom.
PEOPLE: One person, shown from mid-chest down to the hands only, cropped above the shoulders. No face, chin or head in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:5 portrait, 3600 x 4500 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one hand lifting the camera by its strap; (b) the camera lowered at hip height, seen from slightly behind the person.
```

### 6. Contax T2, titanium, front

File name: `6-contax-t2-titanium-front` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Contax T2 window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Contax T2 compact 35mm camera with a champagne titanium shell, seen from the front with the lens retracted flush.
IDENTITY: This is a Contax T2 compact: smooth champagne titanium shell with rounded corners, small round lens on the front, viewfinder and flash windows in a row above it, dark grip strip on one side. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: Standing upright on a pale plaster ledge by the window, a short wrist strap curled beside it. Fine brushing visible in the titanium, light wear on the corners.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen about 20 degrees off straight-on and slightly from above, the camera left of the centre point, the strap curling away to the right. Not a flat front view.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Soft side light from the window on the left, long gentle shadow to the right on the plaster.
COLOUR: From about #D2C9B8 at the top of the frame to about #5D5548 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) resting on its back on a sheet of brown wrapping paper; (b) a closer view with the viewfinder window nearest the lens.
```

### 7. T2 lens extended

File name: `7-t2-lens-extended` (add .jpg, .png or .webp). Used on: Contax T2 window. Generate at 4:3. State: on the site, fine. Attach photo 6 as the reference image.

```text
A realistic photograph, 4:3 landscape. A champagne titanium Contax T2 compact camera with its lens barrel extended, seen from the front right.
IDENTITY: This is a Contax T2 compact: smooth champagne titanium shell with rounded corners, small round lens on the front, viewfinder and flash windows in a row above it, dark grip strip on one side. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 6, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey counter top, switched on. The small front element shows a clean reflection of the window. Light wear on the lens ring.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 40 degrees with the extended lens pointing lower left, body right of the centre point; open counter to the left.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Cool window light from the left along the lens barrel, warm edge light from the cabinets behind.
COLOUR: From about #CFC6B3 at the top of the frame to about #4A4337 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) seen from above showing the top dials softly; (b) closer, the lens filling a third of the frame.
```

### 8. Contax T2 from behind, with three test rolls

File name: `8-contax-t2-from-behind-with-three-test-rolls` (add .jpg, .png or .webp). Used on: Contax T2 window. Generate at 4:3. State: on the site, fine. Attach photo 6 as the reference image.

```text
A realistic photograph, 4:3 landscape. The back of a champagne titanium Contax T2 compact camera, standing beside three used rolls of 35mm film.
IDENTITY: This is a Contax T2 compact: smooth champagne titanium shell with rounded corners, small round lens on the front, viewfinder and flash windows in a row above it, dark grip strip on one side. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 6, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey counter. The camera back is a plain film door with a small window, the viewfinder eyepiece above it with one tiny mark in the titanium beside it. Three plain film canisters lie near it, leaders wound in.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 25 degrees, right of the centre point; the canisters loose on the left, one standing, two on their sides pointing different ways.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Cool window light from the left along the titanium, a warm edge from the cabinets.
COLOUR: From about #D2C9B8 at the top of the frame to about #5D5548 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the film door open, showing the clean film path; (b) closer on the viewfinder corner.
```

### 9. Nikon FM2n, black, with 50mm

File name: `9-nikon-fm2n-black-with-50mm` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Nikon FM2n window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A black Nikon FM2n 35mm SLR with a 50mm lens, black paint worn to brass on the edges of the top plate.
IDENTITY: This is a black Nikon FM2n: a small, square-shouldered, fully manual 35mm SLR with a pointed prism, metal dials, a film advance lever and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the grey linoleum counter beside a short stack of plain film canisters. A thin neck strap lies loosely across the counter.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Three quarter view from the front right, camera right of the centre point and angled about 30 degrees, canisters grouped unevenly on the left: two standing, one on its side.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Cool window light from the left, small bright reflection in the front element, soft shadow to the right.
COLOUR: From about #ABAEAF at the top of the frame to about #26292B at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the film advance lever pulled out as if mid-wind; (b) no canisters, a folded cloth instead.
```

### 10. Nikon FM2n top plate, shutter dial and advance lever

File name: `10-nikon-fm2n-top-plate-shutter-dial-and-advance-lever` (add .jpg, .png or .webp). Used on: Nikon FM2n window. Generate at 4:3. State: replace. Attach photo 9 as the reference image.

```text
A realistic photograph, 4:3 landscape. A close view of the top plate of a black Nikon FM2n: the shutter speed dial, the film advance lever and the frame counter window.
IDENTITY: This is a black Nikon FM2n: a small, square-shouldered, fully manual 35mm SLR with a pointed prism, metal dials, a film advance lever and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 9, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey linoleum counter. Black paint worn to brass along the edges, a little dust by the dial. The dial faces mostly into shadow and its numbers blur out completely.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From above and behind at about 45 degrees; the top plate runs from lower left to upper right, the dial right of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Cool window light from the left with a bright line on the lever, soft shadow under the dial.
COLOUR: From about #C4C6C4 at the top of the frame to about #3A3D3F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lever pulled out as if winding on; (b) wider, with the prism and hot shoe in view.
```

### 11. Nikon FM2n in hand, winding on the film

File name: `11-nikon-fm2n-in-hand-winding-on-the-film` (add .jpg, .png or .webp). Used on: Nikon FM2n window. Generate at 4:5. State: on the site, fine. Attach photo 9 as the reference image.

```text
A realistic photograph, 4:5 portrait. A black Nikon FM2n held in two hands, the right thumb pulling the film advance lever.
IDENTITY: This is a black Nikon FM2n: a small, square-shouldered, fully manual 35mm SLR with a pointed prism, metal dials, a film advance lever and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 9, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: At the shop counter. The person wears a faded blue overshirt. The camera is held at waist height, lens pointing away and down.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From over the counter on the right, about 35 degrees off; camera and hands left of the centre line, one forearm leaving the frame lower right.
CROP SAFETY: Shown large in the view window, keeping the middle 80% both ways. Keep the camera and both hands inside the middle 60% of the frame, a little off the centre point.
LIGHT: Soft window light from the left on the hands, warm cabinet blur behind.
COLOUR: From about #A9AFAE at the top of the frame to about #3C4143 at the bottom.
PEOPLE: One person, hands, forearms and part of the shirt only, cropped well below the shoulders. Natural hands with five fingers each. No face, chin or head.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:5 portrait, 3600 x 4500 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a fingertip on the shutter button; (b) one hand turning the focus ring.
```

# Batch 3: Medium format cameras (photos 12 to 20)

Three cameras, three photos each, mostly on the oak bench. The three photos of a camera must show the very same body and lens.

### 12. Hasselblad 500C/M with waist level finder

File name: `12-hasselblad-500c-m-with-waist-level-finder` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Hasselblad 500C/M window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Hasselblad 500C/M medium format camera, chrome and black, with an 80mm lens and its waist level finder hood popped up.
IDENTITY: This is a Hasselblad 500C/M: a chrome-edged black cube with a silver 80mm lens on the front, a square film back behind, a winding crank on one side and a folding waist level finder on top. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the oak workbench downstairs, a film back's dark slide lying beside it and a blower brush behind. The cube shape of the body is clear.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Three quarter view from the front right and a little above, body right of the centre point, the dark slide pointing off to the lower left. The lamp arm cuts in from one top corner only.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Warm desk lamp from the upper right, cool fill from a basement window on the left. Deep shadow under the lens.
COLOUR: From about #C4C6C4 at the top of the frame to about #2F3234 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the finder hood closed flat; (b) seen from further back with the wall of hand tools soft behind.
```

### 13. Hasselblad, finder open from above

File name: `13-hasselblad-finder-open-from-above` (add .jpg, .png or .webp). Used on: Hasselblad 500C/M window. Generate at 1:1. State: on the site, fine. Attach photo 12 as the reference image.

```text
A realistic photograph, 1:1 square. A Hasselblad 500C/M seen from directly above with its waist level finder open, the ground glass glowing with a soft upside-down picture of the room.
IDENTITY: This is a Hasselblad 500C/M: a chrome-edged black cube with a silver 80mm lens on the front, a square film back behind, a winding crank on one side and a folding waist level finder on top. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 12, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the oak bench. The four flaps of the finder hood stand up around the glass; the picture on the glass is a blur of window light and shelves, with no detail to read.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 20 degrees to the frame edges and placed left of the centre point; the bench grain runs on a diagonal; a blower brush sits in the upper right.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Dim room, the ground glass the brightest thing, lamp light catching the chrome edges from the right.
COLOUR: From about #BFC2C0 at the top of the frame to about #383B3D at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the magnifier flipped up over the glass; (b) a hand's shadow falling across one corner of the bench only.
```

### 14. Hasselblad with the film back taken off

File name: `14-hasselblad-with-the-film-back-taken-off` (add .jpg, .png or .webp). Used on: Hasselblad 500C/M window. Generate at 4:3. State: on the site, fine. Attach photo 12 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Hasselblad 500C/M body with its square A12 film back taken off and standing beside it.
IDENTITY: This is a Hasselblad 500C/M: a chrome-edged black cube with a silver 80mm lens on the front, a square film back behind, a winding crank on one side and a folding waist level finder on top. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 12, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the oak bench downstairs. The empty rear of the body shows two clean black shutter flaps, closed; the film back stands a hand away with its dark slide half pulled out.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from the rear left and a little above. Body right of the centre point, film back lower left and turned the other way, so the two do not match.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Warm desk lamp from the upper right, cool basement daylight from the left.
COLOUR: From about #C4C6C4 at the top of the frame to about #3A3D3F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the film insert pulled out of the back; (b) closer on the open rear of the body.
```

### 15. Pentax 67 II on a wooden bench

File name: `15-pentax-67-ii-on-a-wooden-bench` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Pentax 67 II window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Pentax 67 II medium format camera, a large black SLR-shaped body with a prism finder and a big standard lens, resting on a wooden bench.
IDENTITY: This is a Pentax 67 II: an oversized black SLR shape, much bigger than a 35mm camera, with a large angular prism hump and a wide 105mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: A worn oak bench with dents and an old ring mark. The camera's wide strap is bunched behind it. Its size shows against a small screwdriver lying nearby.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 40 degrees, sitting left of the centre point and slightly back, the strap trailing to the right edge. Bench edge runs on a diagonal.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Warm lamp light from the left front, darker room behind, soft highlight along the lens barrel.
COLOUR: From about #B8B1A6 at the top of the frame to about #3E3934 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) lens cap on, cap catching the light; (b) camera tipped back on its strap lugs so the lens looks slightly upward.
```

### 16. Pentax 67 II with the lens off, mirror visible

File name: `16-pentax-67-ii-with-the-lens-off-mirror-visible` (add .jpg, .png or .webp). Used on: Pentax 67 II window. Generate at 4:3. State: on the site, fine. Attach photo 15 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Pentax 67 II with its lens taken off, showing the big mirror inside the wide lens mount.
IDENTITY: This is a Pentax 67 II: an oversized black SLR shape, much bigger than a 35mm camera, with a large angular prism hump and a wide 105mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 15, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the worn oak bench. The mirror is clean with fresh black foam along its top edge; the 105mm lens stands on its rear cap beside the body, a small blower next to it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Three quarter view from the front left, body left of the centre point, lens lower right and closer to the camera.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Warm lamp from the left front falling into the mirror box, darker room behind.
COLOUR: From about #B8B1A6 at the top of the frame to about #3E3934 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the mirror locked up, showing the shutter curtain; (b) closer on the mount and the new foam.
```

### 17. Pentax 67 II from above, prism and controls

File name: `17-pentax-67-ii-from-above-prism-and-controls` (add .jpg, .png or .webp). Used on: Pentax 67 II window. Generate at 4:3. State: on the site, fine. Attach photo 15 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Pentax 67 II seen from above and behind: the large prism finder, the film advance lever and the controls on the top plate.
IDENTITY: This is a Pentax 67 II: an oversized black SLR shape, much bigger than a 35mm camera, with a large angular prism hump and a wide 105mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 15, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the worn oak bench, the black paint a little shiny where fingers rest. Small markings are tiny and soft. The wide strap runs off the bench.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Looking down at about 50 degrees, the camera lying on a diagonal, prism left of the centre point, lens barrel pointing to the upper right.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Warm lamp raking from the right across the top plate, deep shadow behind the prism.
COLOUR: From about #B8B1A6 at the top of the frame to about #3E3934 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the advance lever pulled out; (b) from the other side with the lens nearer.
```

### 18. Rolleiflex 2.8F, twin lenses, front

File name: `18-rolleiflex-2-8f-twin-lenses-front` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Rolleiflex 2.8F window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Rolleiflex 2.8F twin lens reflex camera seen from the front: an upright box body with two lenses one above the other, focusing hood closed.
IDENTITY: This is a Rolleiflex 2.8F: an upright black box with two lenses one above the other on the front, a focusing hood on top, a film crank on one side and a focusing knob on the other. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: Standing on a low stack of two old cloth-bound books without titles on a cabinet shelf, a leather case lying open behind it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: About 25 degrees off straight-on so one side panel with its crank shows, camera left of the centre point, the open case filling the right background. The books are not squared to each other.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Warm strip light from above and behind, cool daylight on the front from the left. Glass shelf edge catching a line of light.
COLOUR: From about #CDC8BD at the top of the frame to about #3C3833 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) focusing hood open; (b) on the bare counter with the neck strap looped in front.
```

### 19. Rolleiflex from above, focusing screen glowing

File name: `19-rolleiflex-from-above-focusing-screen-glowing` (add .jpg, .png or .webp). Used on: Rolleiflex 2.8F window. Generate at 1:1. State: on the site, fine. Attach photo 18 as the reference image.

```text
A realistic photograph, 1:1 square. A Rolleiflex 2.8F seen from above with its focusing hood open and the bright ground glass glowing.
IDENTITY: This is a Rolleiflex 2.8F: an upright black box with two lenses one above the other on the front, a focusing hood on top, a film crank on one side and a focusing knob on the other. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 18, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On a glass cabinet shelf. The square screen shows a soft blur of window light and shelves with nothing to read. The four hood flaps stand up round it; the tops of the two lenses just show at the front.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From above and slightly behind at about 60 degrees, the body turned 20 degrees and left of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Dim shelf, the screen the brightest thing, a warm strip light on the hood edges.
COLOUR: From about #CDC8BD at the top of the frame to about #3C3833 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the small magnifier flipped up over the screen; (b) lower, with more of the lenses showing.
```

### 20. Rolleiflex side view, crank and new leatherette

File name: `20-rolleiflex-side-view-crank-and-new-leatherette` (add .jpg, .png or .webp). Used on: Rolleiflex 2.8F window. Generate at 4:3. State: on the site, fine. Attach photo 18 as the reference image.

```text
A realistic photograph, 4:3 landscape. The side of a Rolleiflex 2.8F, showing the folding film crank and fresh black leatherette.
IDENTITY: This is a Rolleiflex 2.8F: an upright black box with two lenses one above the other on the front, a focusing hood on top, a film crank on one side and a focusing knob on the other. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 18, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: Standing on the grey counter. The new covering is even and crisp, the metal round it older with fine scratches. The brown leather case lies open far behind.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the crank side at about 40 degrees, the two lenses visible at one edge of the frame, body right of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Cool window light skimming the leatherette so its grain shows, warm blur behind.
COLOUR: From about #CDC8BD at the top of the frame to about #3C3833 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the crank folded out ready to turn; (b) the focusing knob side.
```

# Batch 4: Digital bodies and the Canon (photos 21 to 29)

Three cameras, three photos each. The three photos of a camera must show the very same body and wear.

### 21. Fujifilm X100V, silver, on grey card

File name: `21-fujifilm-x100v-silver-on-grey-card` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Fujifilm X100V window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A silver Fujifilm X100V compact digital camera with a fixed lens, black body covering, on a sheet of mid grey card.
IDENTITY: This is a silver Fujifilm X100V: a small, flat, rangefinder-style digital camera with a silver top plate, black covering, metal dials and a short fixed lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: A plain sheet of grey card curved up slightly at the back, one corner of the card dog-eared. A small lens hood lies off to one side.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera angled about 30 degrees and placed right of the centre point, seen from slightly above; the card's edge crosses a lower corner on a diagonal; the hood sits lower left.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Soft even daylight from the left with a gentle shadow, a faint warm reflection on the top plate.
COLOUR: From about #D0D2D0 at the top of the frame to about #55595B at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the hood fitted to the lens; (b) the rear three quarter view with the screen off and dark.
```

### 22. X100V from behind, screen and dials

File name: `22-x100v-from-behind-screen-and-dials` (add .jpg, .png or .webp). Used on: Fujifilm X100V window. Generate at 4:3. State: on the site, fine. Attach photo 21 as the reference image.

```text
A realistic photograph, 4:3 landscape. The back of a silver Fujifilm X100V: the rear screen switched off, the viewfinder eyepiece in the top left corner and the metal dials on top.
IDENTITY: This is a silver Fujifilm X100V: a small, flat, rangefinder-style digital camera with a silver top plate, black covering, metal dials and a short fixed lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 21, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On a sheet of mid grey card. The dark screen is clean with one faint fingerprint and a soft reflection of the window.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From behind and above at about 40 degrees, camera turned 25 degrees and left of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Soft even daylight from the left, a pale reflection crossing one corner of the screen.
COLOUR: From about #D0D2D0 at the top of the frame to about #55595B at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the screen tilted out; (b) closer on the top dials.
```

### 23. X100V with its box, two batteries and lens hood

File name: `23-x100v-with-its-box-two-batteries-and-lens-hood` (add .jpg, .png or .webp). Used on: Fujifilm X100V window. Generate at 4:3. State: on the site, fine. Attach photo 21 as the reference image.

```text
A realistic photograph, 4:3 landscape. A silver Fujifilm X100V set down with everything it is sold with: a plain black box, two small batteries and a round metal lens hood.
IDENTITY: This is a silver Fujifilm X100V: a small, flat, rangefinder-style digital camera with a silver top plate, black covering, metal dials and a short fixed lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 21, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey counter. The box is plain black with no print, its lid leaning half off. The two batteries lie apart, the hood on its edge against the box.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the front right at about 35 degrees. Camera nearest and right of the centre point, box behind on the left at another angle, small items loose between them.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Cool window light from the left, soft shadows, a warm glow far behind.
COLOUR: From about #D0D2D0 at the top of the frame to about #55595B at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the strap coiled inside the lid; (b) the hood fitted on the lens.
```

### 24. Sony A7 III, body only, rear screen lit

File name: `24-sony-a7-iii-body-only-rear-screen-lit` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Sony A7 III window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Sony A7 III mirrorless camera body without a lens, body cap fitted, seen from the rear three quarter with its screen softly lit.
IDENTITY: This is a Sony A7 III: a compact black full-frame mirrorless body with a central viewfinder hump and a deep hand grip. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the counter in a dimmer corner. The rear screen glows with a soft out-of-focus picture of the shop interior and shows no icons, menus or writing. A battery lies next to the body.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Body turned about 35 degrees so the grip is nearest, placed left of the centre point; the battery sits to the right, not parallel to anything.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Low room light, the screen's own cool glow on the counter top, a warm rim from a cabinet behind.
COLOUR: From about #A6AAAD at the top of the frame to about #202326 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) screen tilted out on its hinge; (b) seen from the front with the sensor chamber covered by the cap.
```

### 25. Sony A7 III from the front, sensor showing

File name: `25-sony-a7-iii-from-the-front-sensor-showing` (add .jpg, .png or .webp). Used on: Sony A7 III window. Generate at 4:3. State: on the site, fine. Attach photo 24 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Sony A7 III body from the front with the lens and cap off, its full-frame sensor showing inside the metal lens mount.
IDENTITY: This is a Sony A7 III: a compact black full-frame mirrorless body with a central viewfinder hump and a deep hand grip. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 24, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey counter. The sensor is spotless with a faint green and violet sheen; the body cap lies next to it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Three quarter view from the front left and a little above, body right of the centre point, the cap lower left.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Soft window light from the left falling into the mount, darker room behind.
COLOUR: From about #A6AAAD at the top of the frame to about #202326 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a small air blower beside it; (b) closer on the mount and sensor.
```

### 26. Sony A7 III grip, light wear close up

File name: `26-sony-a7-iii-grip-light-wear-close-up` (add .jpg, .png or .webp). Used on: Sony A7 III window. Generate at 4:3. State: on the site, fine. Attach photo 24 as the reference image.

```text
A realistic photograph, 4:3 landscape. A close view of the hand grip and shutter button of a Sony A7 III, showing light honest wear.
IDENTITY: This is a Sony A7 III: a compact black full-frame mirrorless body with a central viewfinder hump and a deep hand grip. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 24, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey counter. The textured grip is slightly shiny where a palm rests and the paint has a fine rub on one corner. The rest of the camera runs softly out of focus.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the grip side at about 45 degrees and slightly above; grip left of the centre point, the viewfinder hump falling away to the right.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Low side light from the window so the texture and wear show.
COLOUR: From about #A6AAAD at the top of the frame to about #202326 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the memory card door open; (b) from above, with the dials in view.
```

### 27. Canon AE-1 Program on a shelf of film

File name: `27-canon-ae-1-program-on-a-shelf-of-film` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Canon AE-1 Program window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Canon AE-1 Program 35mm SLR in silver and black with a 50mm lens, sitting on a shelf among rolls of film.
IDENTITY: This is a silver and black Canon AE-1 Program: a 1980s 35mm SLR with a silver top plate, black prism front, ribbed black covering and a black 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: A black steel shelf. Around the camera are plain film boxes in faded yellow, green and white with their printed sides turned away, and a few loose canisters. A little dust on the shelf.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Shelf seen about 30 degrees from the right so it recedes to the left; the camera sits right of the centre point, boxes piled unevenly on the left and one fallen forward.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Warm strip light from above, cool spill from the window, soft shadows between the boxes.
COLOUR: From about #C3C0BA at the top of the frame to about #3A3835 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera's back open showing the empty film chamber; (b) fewer boxes and more empty shelf.
```

### 28. Canon AE-1 Program with the back open, new seals

File name: `28-canon-ae-1-program-with-the-back-open-new-seals` (add .jpg, .png or .webp). Used on: Canon AE-1 Program window. Generate at 4:3. State: on the site, fine. Attach photo 27 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Canon AE-1 Program with its film door swung open, showing the shutter curtain, the film rails and fresh black light seals.
IDENTITY: This is a silver and black Canon AE-1 Program: a 1980s 35mm SLR with a silver top plate, black prism front, ribbed black covering and a black 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 27, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the green cutting mat of the repair bench. A thin strip of black foam and tweezers lie beside it. The camera is empty.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From behind at about 40 degrees above, camera turned 20 degrees and right of the centre point, the open door pointing to the lower left.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Desk lamp from the upper left into the film chamber, dark bench around.
COLOUR: From about #C3C0BA at the top of the frame to about #3A3835 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a roll of film dropped into the chamber; (b) closer on the seal along the door channel.
```

### 29. Canon AE-1 Program from above, dials and 50mm lens

File name: `29-canon-ae-1-program-from-above-dials-and-50mm-lens` (add .jpg, .png or .webp). Used on: Canon AE-1 Program window. Generate at 4:3. State: on the site, fine. Attach photo 27 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Canon AE-1 Program seen from above: the silver top plate, the shutter dial and advance lever, and the black 50mm lens with its aperture ring.
IDENTITY: This is a silver and black Canon AE-1 Program: a 1980s 35mm SLR with a silver top plate, black prism front, ribbed black covering and a black 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 27, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On a black steel shelf with a little dust. Markings are tiny and soft. One loose film canister rolls near the lens.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Looking down at about 55 degrees, the camera on a diagonal, lens pointing to the lower left, dial right of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Warm strip light from above, cool spill from the window on one side.
COLOUR: From about #C3C0BA at the top of the frame to about #3A3835 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the advance lever open; (b) the rewind crank side nearest.
```

# Batch 5: Instant camera and lenses (photos 30 to 38)

One camera and two lenses, three photos each. The three photos of an item must show the very same item.

### 30. Polaroid SX-70 folded open, side

File name: `30-polaroid-sx-70-folded-open-side` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Polaroid SX-70 window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Polaroid SX-70 folding instant camera opened into its angular working shape, seen from the side: brushed chrome with tan leather panels.
IDENTITY: This is a Polaroid SX-70: a flat folding instant camera in brushed chrome and tan leather that opens into a slanted wedge. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the pale plaster window ledge. The leather shows creases and the chrome has fine scratches. A plain white instant print with nothing on it lies face down nearby.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: True side profile turned about 15 degrees toward the camera, placed left of the centre point with the lens end pointing right; the print sits lower right at a careless angle.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Daylight from behind and left, bright edge along the chrome, soft shadow forward onto the ledge.
COLOUR: From about #D9D0C3 at the top of the frame to about #5B4F44 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera half folded; (b) seen slightly from above so the leather top panel shows.
```

### 31. Polaroid SX-70 folded flat

File name: `31-polaroid-sx-70-folded-flat` (add .jpg, .png or .webp). Used on: Polaroid SX-70 window. Generate at 4:3. State: on the site, fine. Attach photo 30 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Polaroid SX-70 folded completely flat: a slim slab of brushed chrome and tan leather, like a cigar case.
IDENTITY: This is a Polaroid SX-70: a flat folding instant camera in brushed chrome and tan leather that opens into a slanted wedge. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 30, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the pale plaster window ledge. Fine scratches in the chrome, a crease in the leather. The strap ring at one end catches the light.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From above at about 45 degrees, the slab lying on a diagonal and left of the centre point, bare ledge to the right.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Daylight from behind and left, bright line along the chrome edge, soft shadow in front.
COLOUR: From about #D9D0C3 at the top of the frame to about #5B4F44 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) just starting to open, the top lifted a finger wide; (b) standing on its long edge against the window frame.
```

### 32. Polaroid SX-70 lens and bellows close up

File name: `32-polaroid-sx-70-lens-and-bellows-close-up` (add .jpg, .png or .webp). Used on: Polaroid SX-70 window. Generate at 4:3. State: on the site, fine. Attach photo 30 as the reference image.

```text
A realistic photograph, 4:3 landscape. A close view of an open Polaroid SX-70: the small lens, the focusing wheel and the fresh black bellows behind them.
IDENTITY: This is a Polaroid SX-70: a flat folding instant camera in brushed chrome and tan leather that opens into a slanted wedge. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 30, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the pale plaster window ledge. The bellows folds are crisp with no holes, the chrome round the lens softly scratched.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the front left at about 40 degrees, lens right of the centre point and sharp, the tan leather falling out of focus behind.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Side daylight from the left picking out each fold of the bellows.
COLOUR: From about #D9D0C3 at the top of the frame to about #5B4F44 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the red shutter button in view; (b) lower, looking up the slope of the bellows.
```

### 33. Zeiss Planar 50mm, front element catching light

File name: `33-zeiss-planar-50mm-front-element-catching-light` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Zeiss Planar 50mm f/1.4 window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Zeiss Planar 50mm lens standing on its rear cap, its front element catching the light with purple and amber coating reflections.
IDENTITY: This is a Zeiss Planar 50mm for Contax/Yashica: a compact, all-black manual lens with a ribbed rubber focus ring and an aperture ring at the back. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the green cutting mat of the repair bench, a front lens cap and a microfibre cloth nearby. A few dust specks on the barrel.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Looking down at about 40 degrees into the front element, lens right of the centre point; the cap lower left, cloth edge entering from the top left corner.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Desk lamp from the upper left making the coating glow, darker bench around, soft shadow to the right.
COLOUR: From about #BCC3C6 at the top of the frame to about #2A3236 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lens lying on its side with the aperture ring facing up; (b) a lower angle so the glass shows a reflection of the window.
```

### 34. Planar 50mm from the side, focus ring

File name: `34-planar-50mm-from-the-side-focus-ring` (add .jpg, .png or .webp). Used on: Zeiss Planar 50mm f/1.4 window. Generate at 4:3. State: replace. Attach photo 33 as the reference image.

```text
A realistic photograph, 4:3 landscape. The same short, compact Zeiss Planar 50mm lens as its main photo, lying on its side, showing the ribbed rubber focus ring and the aperture ring. The barrel is about as long as it is wide; no window, no second ring.
IDENTITY: This is a Zeiss Planar 50mm for Contax/Yashica: a compact, all-black manual lens with a ribbed rubber focus ring and an aperture ring at the back. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 33, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the green cutting mat. Black barrel with light wear on the ribs, the depth scale tiny and soft. It rests against a folded cloth so it does not roll.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From about 30 degrees above, the lens on a diagonal, front end to the lower right, body left of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Desk lamp from the upper left, a long highlight along the barrel.
COLOUR: From about #BCC3C6 at the top of the frame to about #2A3236 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) focused close so the barrel is extended; (b) standing on its cap, seen level.
```

### 35. Planar 50mm rear mount and clean glass

File name: `35-planar-50mm-rear-mount-and-clean-glass` (add .jpg, .png or .webp). Used on: Zeiss Planar 50mm f/1.4 window. Generate at 4:3. State: on the site, fine. Attach photo 33 as the reference image.

```text
A realistic photograph, 4:3 landscape. The back of a Zeiss Planar 50mm lens: the bright metal bayonet mount and the clean rear glass.
IDENTITY: This is a Zeiss Planar 50mm for Contax/Yashica: a compact, all-black manual lens with a ribbed rubber focus ring and an aperture ring at the back. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 33, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the green cutting mat, front end down, the rear cap taken off and lying nearby. The glass is clear with a small amber reflection.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Looking down at about 45 degrees, mount right of the centre point and slightly tipped, the cap lower left.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Lamp from the right making the metal mount bright, dark mat around.
COLOUR: From about #BCC3C6 at the top of the frame to about #2A3236 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lens held up to the lamp by its own shadowed edge, no hands; (b) the aperture closed a little, seen through the rear glass.
```

### 36. Helios 44-2, aperture blades visible

File name: `36-helios-44-2-aperture-blades-visible` (add .jpg, .png or .webp). Used on: Shop tile, first photo in the Helios 44-2 window, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Helios 44-2 58mm lens, an old Soviet lens with a worn black barrel, looking into the front with the eight aperture blades closed down to a small opening.
IDENTITY: This is a Helios 44-2 58mm: a worn, all-black Soviet lens with scalloped metal grip rings and a deep-set front element. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the oak bench, lying tilted on a folded cloth. Paint is worn through on the focusing ring and there is a little oil sheen on the blades.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen about 30 degrees off the lens axis so the opening is an oval, lens left of the centre point; the cloth runs off to the right edge.
CROP SAFETY: A 4:5 shop tile keeps the middle 65% of the width, the wide view window keeps the middle 58% of the height, and a small moving pill keeps the middle 38% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Lamp from the right skimming the blades so each one shows, deep shadow inside the barrel.
COLOUR: From about #BDB7AC at the top of the frame to about #322E2A at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lens held upright on its rear cap; (b) blades wide open showing the glass through to the bench.
```

### 37. Helios 44-2 from the side, worn focus ring

File name: `37-helios-44-2-from-the-side-worn-focus-ring` (add .jpg, .png or .webp). Used on: Helios 44-2 window. Generate at 4:3. State: on the site, fine. Attach photo 36 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Helios 44-2 58mm lens lying on its side, showing the scalloped focus ring with the paint worn to metal on its ridges.
IDENTITY: This is a Helios 44-2 58mm: a worn, all-black Soviet lens with scalloped metal grip rings and a deep-set front element. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 36, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the oak bench beside a folded grey cloth. Old engraving on the barrel is tiny and soft. A screw thread shows at the back.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From about 30 degrees above, the lens on a diagonal with its threaded end to the upper left, body right of the centre point.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Lamp from the right skimming the ridges, deep shadow on the near side.
COLOUR: From about #BDB7AC at the top of the frame to about #322E2A at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) standing on its front, thread upwards; (b) focused close so the inner barrel shows.
```

### 38. Helios 44-2 with its mount adapter

File name: `38-helios-44-2-with-its-mount-adapter` (add .jpg, .png or .webp). Used on: Helios 44-2 window. Generate at 4:3. State: on the site, fine. Attach photo 36 as the reference image.

```text
A realistic photograph, 4:3 landscape. A Helios 44-2 58mm lens with a thin metal mount adapter ring lying beside it, ready to be screwed on.
IDENTITY: This is a Helios 44-2 58mm: a worn, all-black Soviet lens with scalloped metal grip rings and a deep-set front element. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 36, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the oak bench. The lens stands front end down with its fine rear thread upward; the plain silver and black ring lies flat a finger away. No camera in the picture.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From about 40 degrees above, lens left of the centre point, ring lower right and partly in shadow.
CROP SAFETY: Shown large in the view window, keeping about the middle 77% both ways, and as a tiny pill that keeps the middle 51% of the height. Keep the main subject inside the middle half of the frame, a little off the centre point, with plain surroundings outside it.
LIGHT: Lamp from the right, a bright arc on the ring, brown shadow behind.
COLOUR: From about #BDB7AC at the top of the frame to about #322E2A at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the ring already half screwed on; (b) the ring leaning against the lens.
```

# Batch 6: Rental cameras (photos 39 to 44)

Same shop, same daylight from the left, working kit that is clean but used. Each picture shows exactly what the kit list on the Rent page says.

### 39. Sony FX3 rigged in a cage

File name: `39-sony-fx3-rigged-in-a-cage` (add .jpg, .png or .webp). Used on: Rent tile, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Sony FX3 compact cinema camera in an aluminium cage with a top handle and a compact lens.
IDENTITY: This is a Sony FX3: a small, flat-topped, dark grey video camera with no viewfinder hump, inside a black aluminium cage with a top handle. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the black steel rental shelf. Three batteries and two small memory cards lie loose in front, a blank white tag on a string hangs from the handle. No monitor.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Three quarter view about 40 degrees from the front left, camera right of the centre point, batteries lower left at odd angles; a shelf upright cuts in on the left only.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Cool daylight from the left, warm cabinet glow behind, small highlights along the cage edges.
COLOUR: From about #A8ACAF at the top of the frame to about #1F2225 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) on the counter with the handle lying beside it; (b) without the lens, body cap on.
```

### 40. Canon C70 on a shoulder rig

File name: `40-canon-c70-on-a-shoulder-rig` (add .jpg, .png or .webp). Used on: Rent tile, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Canon C70 cinema camera mounted on a shoulder rig with a shoulder pad, two hand grips and a matte box.
IDENTITY: This is a Canon C70: a chunky black cinema camera shaped like an oversized stills camera, on a shoulder rig. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: Resting on the oak bench with the rig's rods pointing away, a coiled cable and a battery beside it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from the rear left three quarter and a little above, rig left of the centre point and running back on a diagonal; battery and cable grouped lower right.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Lamp from the upper right, soft cool fill from the left, matte black surfaces holding detail.
COLOUR: From about #AEB0B1 at the top of the frame to about #232629 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) standing on a low tripod instead of the bench; (b) hand grips folded in for packing.
```

### 41. Pocket 6K with SSD attached

File name: `41-pocket-6k-with-ssd-attached` (add .jpg, .png or .webp). Used on: Rent tile, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Blackmagic Pocket Cinema Camera 6K Pro with a slim black SSD drive clamped on top and joined to the camera by a short cable.
IDENTITY: This is a Blackmagic Pocket Cinema Camera 6K Pro: a wide black carbon-textured body with a large grip and a big tilting rear screen. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the grey counter, lens fitted, a small cage plate holding the drive. The SSD is clearly a flat matte slab the size of a playing card. Four batteries stand loosely beside it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 35 degrees, right of the centre point; the cable makes a loose loop; the batteries lower left in an uneven group.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Window light from the left, a soft reflection on the dark screen, shadow to the right.
COLOUR: From about #B1B3B4 at the top of the frame to about #2A2C2F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) seen from the front with the drive just visible; (b) in a small cage with a top handle.
```

### 42. EOS R5 with grip

File name: `42-eos-r5-with-grip` (add .jpg, .png or .webp). Used on: Rent tile, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Canon EOS R5 mirrorless camera with a battery grip fitted and a standard zoom lens.
IDENTITY: This is a Canon EOS R5: a black full-frame mirrorless camera with a rounded viewfinder hump, a battery grip under it. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: Standing on the counter on its grip, a second battery and a wrist strap next to it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Three quarter view about 35 degrees from the front right and slightly below eye level, camera left of the centre point, lens pointing lower right; the loose items on the right, uneven.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Cool side light from the window, warm strip-light reflection in the lens front.
COLOUR: From about #ABAFB1 at the top of the frame to about #25282A at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) lying on its back with the lens up; (b) lens off and capped beside the body.
```

### 43. GFX100S on a tripod head

File name: `43-gfx100s-on-a-tripod-head` (add .jpg, .png or .webp). Used on: Rent tile, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A Fujifilm GFX100S medium format digital camera on a tripod head, with a short GF 63mm prime lens.
IDENTITY: This is a Fujifilm GFX100S: a black medium format digital camera, thicker than a normal mirrorless body, with a low viewfinder hump and a short GF 63mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: In the shop near the window, only the top of the tripod and the head in view. A cable release hangs from the camera.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from the side at about 30 degrees, camera right of the centre point and tilted slightly down; the tripod leg enters from the lower left corner; window blur on the left.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Strong soft daylight from the left, darker room behind, clean highlight on the lens barrel.
COLOUR: From about #BBBDBD at the top of the frame to about #2F3233 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) camera in upright orientation on the head; (b) a wider view with more of the tripod.
```

### 44. Rental Leica with film rolls

File name: `44-rental-leica-with-film-rolls` (add .jpg, .png or .webp). Used on: Rent tile, home page cards. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A black Leica M6 film camera kept for rental, with a compact 35mm lens, a leather strap and two rolls of black and white 35mm film.
IDENTITY: This is a black Leica M6 rangefinder: flat top plate, three front windows, small round red badge, compact black 35mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On a folded grey blanket on the counter. The two canisters are plain white and black with no lettering, one standing, one on its side with its leader out. A blank white rental tag hangs from the strap lug.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 30 degrees and placed left of the centre point; the two rolls lower right, apart from each other, the strap trailing out of frame.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Cool window light from the left, soft folds of shadow in the blanket.
COLOUR: From about #C4C4BF at the top of the frame to about #3E3F3D at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera's base plate off beside it for loading; (b) only one roll, standing.
```

# Batch 7: Rental lenses and lights (photos 45 to 48)

Same shop and light as the rental cameras. The number of lenses or lights must match the kit list.

### 45. Four cinema primes in a foam case

File name: `45-four-cinema-primes-in-a-foam-case` (add .jpg, .png or .webp). Used on: Rent tile. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. A hard carry case open on the bench with four cinema prime lenses in foam cut-outs.
SCENE: Three lenses sit in their cut-outs with caps on; the fourth has been lifted out and stands on the bench beside the case with its cap off. The foam is slightly worn at the edges.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Case seen from the front left corner and from above at about 45 degrees so it sits on a diagonal, its body left of the centre point; the lifted lens lower right. The lid leans back unevenly.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Lamp from the upper right, soft daylight from the left, glints on the lens gear rings.
COLOUR: From about #B7B4AD at the top of the frame to about #2E2C29 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) all four lenses in the case and one cap resting on the foam; (b) the case half closed.
```

### 46. Sigma cine primes lined up

File name: `46-sigma-cine-primes-lined-up` (add .jpg, .png or .webp). Used on: Rent tile. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. Four Sigma cine prime lenses of different lengths standing on a counter.
SCENE: On the grey linoleum counter. Exactly four lenses at slightly different distances from the camera, two close together, one apart, front caps off on two of them. Focus gear rings visible.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: The group recedes on a diagonal from lower left to upper right and is never a straight row; the nearest lens sits left of the centre point and is the sharpest; spacing between lenses is uneven.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Cool window light from the left, each barrel with a long soft highlight, warm blur of cabinets behind.
COLOUR: From about #ADB0B2 at the top of the frame to about #222528 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one lens lying on its side in front; (b) three lenses only, more counter showing.
```

### 47. Aputure 600d with softbox open

File name: `47-aputure-600d-with-softbox-open` (add .jpg, .png or .webp). Used on: Rent tile. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. An Aputure 600d LED light on a stand with a large round softbox open and glowing.
SCENE: In the back of the shop on the concrete floor, a sandbag on the stand's leg, the power cable running across the floor to a control box.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Softbox seen about 45 degrees from the side so it is an oval, placed right of the centre point; the stand and sandbag lower left; the wall behind catches uneven spill.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: The softbox itself is the main light, dimmed so its fabric keeps texture; the room around falls to grey.
COLOUR: From about #C9C7C1 at the top of the frame to about #484640 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) softbox off and collapsed halfway; (b) seen from behind with light spilling past its edge.
```

### 48. Four colour tubes leaning on a wall

File name: `48-four-colour-tubes-leaning-on-a-wall` (add .jpg, .png or .webp). Used on: Rent tile. Generate at 1:1. State: on the site, fine.

```text
A realistic photograph, 1:1 square. Four short, two-foot LED tube lights leaning against a plaster wall, switched on.
SCENE: The tubes are about as long as a forearm and hand, and run on batteries, so there are no cables. They lean at slightly different angles on a low black case. They glow warm white, pale lilac, cool white and one safelight red, all dimmed and soft.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: The group sits left of the centre point, spaced unevenly with two nearly touching; seen about 30 degrees along the wall so the tubes overlap a little.
CROP SAFETY: A tall 4:5 rental tile keeps the middle 65% of the width; floating home page cards keep the middle 74% of the height. Keep the whole subject inside the middle 55% of the frame both ways, a little off the centre point, plain surroundings out to every edge.
LIGHT: Only the tubes and a little grey daylight; their glow washes softly up the plaster and mixes on the floor.
COLOUR: From about #B9B3BA at the top of the frame to about #2F2B33 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1:1 square, 4096 x 4096 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one tube lying on the floor; (b) only the red and the lilac tubes lit.
```

# Batch 8: At the counter by day (photos 49 to 55)

One counter, one window on the left, the same cabinets behind.

### 49. Glass cabinet of film bodies

File name: `49-glass-cabinet-of-film-bodies` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. A tall glass cabinet full of second-hand film cameras on glass shelves.
SCENE: Inside the shop. Cameras of different sizes sit at different angles with small blank tags on strings. One shelf has a gap where a camera has been taken out. Warm strip lights run down the cabinet's steel frame.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Cabinet seen about 30 degrees from its front so the shelves recede to the right. One dark steel upright of the cabinet frame, with a lit camera beside it, stands just right of the centre line for the narrow crop. Shelves are unevenly filled.
CROP SAFETY: Fills a panel that opens and closes. Closed, it is a tall sliver keeping only the middle 19% of the width; on phones it is a wide strip keeping the middle 39% of the height. Put one strong part of the subject where those two bands cross, just left or right of the exact centre, and let the story spread sideways. White text covers the lower third: keep it darker and calm.
LIGHT: Warm strip lights inside the cabinet, cool daylight reflecting faintly in the glass, darker floor below.
COLOUR: From about #C8C9C5 at the top of the frame to about #3D403F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the cabinet door standing open; (b) evening, the cabinet the only light source.
```

### 50. Hands passing a camera over the counter

File name: `50-hands-passing-a-camera-over-the-counter` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. A camera being handed across a shop counter from one pair of hands to another.
SCENE: A silver and black 35mm camera mid-exchange over the grey linoleum counter. One rolled grey shirt sleeve, one dark jacket cuff. An open cardboard box on the counter.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from the side of the counter at about 30 degrees. The camera and the two nearest hands meet just left of the centre line for the narrow crop; forearms come in from opposite sides at different heights; the box sits to the right.
CROP SAFETY: Fills a panel that opens and closes. Closed, it is a tall sliver keeping only the middle 19% of the width; on phones it is a wide strip keeping the middle 39% of the height. Put one strong part of the subject where those two bands cross, just left or right of the exact centre, and let the story spread sideways. White text covers the lower third: keep it darker and calm.
LIGHT: Cool window light from the left across the hands, warm cabinets behind, darker counter front in the lower third.
COLOUR: From about #BEB9B0 at the top of the frame to about #46413A at the bottom.
PEOPLE: Two people, hands and forearms only, cropped well below the shoulders. Natural hands with five fingers each, real skin texture. No faces or heads.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera just set down, one hand still on it; (b) the giver's hands holding it by its strap.
```

### 51. Trade-in box on the counter

File name: `51-trade-in-box-on-the-counter` (add .jpg, .png or .webp). Used on: About page, inside the opening statement. Generate at 3:2. State: on the site, fine.

```text
A realistic photograph, 3:2 landscape. An open cardboard box on a shop counter with an old camera and a lens sitting in crumpled paper.
SCENE: A plain brown box, flaps open at different angles, on the dark grey counter. One silver camera top shows clearly above the paper.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Box turned about 30 degrees and placed slightly left of the centre point, filling much of the middle band; plain dark counter and soft background around it.
CROP SAFETY: Shown very small, about 110 pixels wide, as a rounded pill inside a sentence, keeping the middle 57% of the height and 81% of the width. One bold, simple subject in the middle band, strong light and dark shapes, nothing fussy.
LIGHT: Strong soft daylight from the left so the box is light against a darker background.
HEADLINE: This picture sits inside the sentence "We buy cameras people have stopped using". It only has to say: a box of old cameras arriving.
COLOUR: From about #C6C2BA at the top of the frame to about #4F4A43 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:2 landscape, 4800 x 3200 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a camera strap hanging over the box edge; (b) the box seen slightly from above.
```

### 52. Drawer of old cameras on the counter

File name: `52-drawer-of-old-cameras-on-the-counter` (add .jpg, .png or .webp). Used on: Shop page, trade-in section. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. A worn wooden drawer from a home dresser, carried into a camera shop and set on the counter for a trade-in valuation, crammed with old cameras.
SCENE: A scuffed black 1970s SLR with its cap on, a silver compact, a folding camera half open on its bellows, a light meter, two film canisters with plain labels, a knot of leather straps, a dead flash. Dust in the corners, a loose lens hood.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the customer side, about 40 degrees down. The drawer turned 20 degrees, left of the centre point, its far corner running out of frame; clear counter on the right third. Cameras at mixed angles, one strap spilling over the edge.
CROP SAFETY: Shown at 4:3 in a near-black section, keeping the middle 75% both ways. Keep the drawer inside the middle 60% of width and height, off the centre point; darks rich but detailed.
LIGHT: Warm cabinet light from behind left, soft cool window fill, deep soft shadow at the drawer front.
COLOUR: From about #9C9A94 at the top of the frame to about #2E2C29 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a loupe and a cloth tape measure beside the drawer; (b) closer, the folding camera sharpest.
```

### 53. Booking calendar on the counter screen

File name: `53-booking-calendar-on-the-counter-screen` (add .jpg, .png or .webp). Used on: Rent page, first-time steps. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. A tablet on a stand on the shop counter showing a month view of a booking calendar.
SCENE: The screen shows a soft grid of pale squares with a few filled in grey and two in safelight red; it is slightly out of focus and carries no readable letters or numbers. A pen and a blank paper pad lie beside the stand.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen about 35 degrees from the left and slightly above; the tablet sits right of the centre point, angled away; pen and pad lower left; cabinets blurred behind on one side.
CROP SAFETY: Computers keep about the middle 62% of the width; phones cut it to a tall frame that keeps only the middle 42% of the width. Keep the main subject inside the middle 40% of the width and 70% of the height, a little off the centre point.
LIGHT: Cool window light from the left, the screen a soft glow, warm blur behind.
COLOUR: From about #C9CCCB at the top of the frame to about #4A4E50 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a camera body on the counter in the soft foreground; (b) evening light with the screen brighter.
```

### 54. ID check at the counter, hands only

File name: `54-id-check-at-the-counter-hands-only` (add .jpg, .png or .webp). Used on: Rent page, first-time steps. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. An identity check at a shop counter: a customer's hand sliding a plastic card and a folded letter across to a staff member's hand.
SCENE: On the grey linoleum counter. The card is face down showing its plain back and the letter is folded shut, so nothing can be read. A camera case stands closed to one side.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from the end of the counter at about 30 degrees. The card and fingertips sit left of the centre point; one arm enters from the lower right, the other from the upper left, at different angles.
CROP SAFETY: Computers keep about the middle 62% of the width; phones cut it to a tall frame that keeps only the middle 42% of the width. Keep the main subject inside the middle 40% of the width and 70% of the height, a little off the centre point.
LIGHT: Soft daylight from the left, gentle shadows of the hands on the counter.
COLOUR: From about #C2BFB8 at the top of the frame to about #47433D at the bottom.
PEOPLE: Two people, hands and wrists only, cropped far below the shoulders. Natural hands with five fingers each, real skin texture. No faces or heads.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the staff hand holding a pen over a blank form; (b) only the customer's hand, the card halfway across.
```

### 55. Nadia at the counter, back to camera

File name: `55-nadia-at-the-counter-back-to-camera` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4. State: replace.

```text
A realistic photograph, 3:4 portrait. A woman standing at the shop counter with her back to the camera, sorting cameras that have just come in.
SCENE: She has short natural black hair, a dark green work shirt with the sleeves pushed up, and brown skin. Three cameras and an open box are on the counter in front of her; the cabinets glow beyond.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera directly behind her, a little to her left. She stands left of the centre line, head bowed and turned to the far side so only hair and the back of her neck show, no ear, cheek or nose; the counter runs away on a diagonal to the right.
CROP SAFETY: A tall tile that keeps the middle 81% both ways (74% of the height on phones). Keep the back, shoulders and hands inside that area, a little off the centre line.
LIGHT: Cool window light from the left on her shoulder and sleeve, warm cabinet light beyond.
COLOUR: From about #BFBAB1 at the top of the frame to about #433E37 at the bottom.
PEOPLE: One adult, seen from behind from the hips up. Only the back of her head, her shoulders, back and forearms show. No face, no profile, no reflection of her face in the glass.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) she lifts one camera to look at its base; (b) a wider view with more of the shop floor.
```

# Batch 9: The rental room (photos 56 to 61)

The same black steel shelves, black hard cases and blank white tags.

### 56. Cinema kit laid out on a grey blanket

File name: `56-cinema-kit-laid-out-on-a-grey-blanket` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. A cinema camera kit laid out for a hire on a grey moving blanket: camera body, three lenses, batteries, a monitor, cables and a tripod head.
SCENE: On the concrete floor of the shop. Items are grouped by kind but loosely, some overlapping the blanket's stitched edge, a cable half uncoiled.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from standing height at about 50 degrees, not straight down, with the blanket running on a diagonal. The camera body stands upright just left of the centre line for the narrow crop; lenses to one side, smaller items scattered wider on the other.
CROP SAFETY: Fills a panel that opens and closes. Closed, it is a tall sliver keeping only the middle 19% of the width; on phones it is a wide strip keeping the middle 39% of the height. Put one strong part of the subject where those two bands cross, just left or right of the exact centre, and let the story spread sideways. White text covers the lower third: keep it darker and calm.
LIGHT: Soft daylight from the left, long gentle shadows to the right, darker toward the bottom edge.
COLOUR: From about #AFB4B7 at the top of the frame to about #262A2E at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) an open hard case at the top edge of the blanket; (b) fewer items and more blanket.
```

### 57. Rental shelves, labelled cases

File name: `57-rental-shelves-labelled-cases` (add .jpg, .png or .webp). Used on: About page, inside the opening statement. Generate at 3:2. State: on the site, fine.

```text
A realistic photograph, 3:2 landscape. Black steel shelves holding hard equipment cases with blank white tags.
SCENE: The rental room. Grey and black cases of two sizes, handles facing out, one case pulled forward and not pushed back. Tags hang at different lengths and carry no writing.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Shelves seen about 35 degrees from the left so they recede to the right; the pulled-out case sits left of the centre point in the middle band.
CROP SAFETY: Shown very small, about 110 pixels wide, as a rounded pill inside a sentence, keeping the middle 57% of the height and 81% of the width. One bold, simple subject in the middle band, strong light and dark shapes, nothing fussy.
LIGHT: Cool daylight from the left catching the case edges and tags, darker gaps between shelves.
HEADLINE: This picture sits at the end of the sentence "Most of what we stock has already been through our hands twice". It only has to say: kit on shelves, ready to go out again.
COLOUR: From about #A9AEB1 at the top of the frame to about #2E3236 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:2 landscape, 4800 x 3200 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) one shelf with an empty gap; (b) closer, two cases and three tags only.
```

### 58. Kit check, case open on the bench

File name: `58-kit-check-case-open-on-the-bench` (add .jpg, .png or .webp). Used on: Rent page, first-time steps. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. A rental kit being checked: a hard case open on the workbench with a camera switched on beside it.
SCENE: Batteries stand in a loose group, memory cards in a small tray, a clipboard with a blank ruled sheet and a pen. The camera's screen glows softly with no icons or writing.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen at about 45 degrees from the front right. The camera sits left of the centre point; the open case fills the upper right on a diagonal; batteries are grouped unevenly, one lying down.
CROP SAFETY: Computers keep about the middle 62% of the width; phones cut it to a tall frame that keeps only the middle 42% of the width. Keep the main subject inside the middle 40% of the width and 70% of the height, a little off the centre point.
LIGHT: Lamp from the upper left, cool fill from the right, soft glow from the screen.
COLOUR: From about #B5B9BB at the top of the frame to about #2C3033 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the clipboard nearer the camera and the pen on top; (b) a lens standing beside the camera with its cap off.
```

### 59. Returned cases stacked by the door

File name: `59-returned-cases-stacked-by-the-door` (add .jpg, .png or .webp). Used on: Rent page, first-time steps. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. Hard equipment cases stacked by the shop door after being returned.
SCENE: Four cases of different sizes stacked unevenly on the concrete floor just inside the open door, the top one slightly askew, a tripod bag leaning against them. Morning street light outside.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen about 30 degrees from inside the shop. The stack sits right of the centre point; the bright doorway is on the left third; the tripod bag leans across toward the lower left.
CROP SAFETY: Computers keep about the middle 62% of the width; phones cut it to a tall frame that keeps only the middle 42% of the width. Keep the main subject inside the middle 40% of the width and 70% of the height, a little off the centre point.
LIGHT: Bright morning daylight through the door from the left, long shadows of the cases across the floor to the right.
COLOUR: From about #BDBAB2 at the top of the frame to about #3B3933 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a wet umbrella leaning by the door; (b) only two cases and the tripod bag.
```

### 60. Priya packing a case, hands and shoulders

File name: `60-priya-packing-a-case-hands-and-shoulders` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4. State: on the site, fine.

```text
A realistic photograph, 3:4 portrait. A woman packing a rental case, seen from the shoulders down.
SCENE: She wears a charcoal jumper and has a thin silver bracelet. She lowers a lens into a foam cut-out in an open hard case on the black shelf unit; a blank white tag hangs from the case handle.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen from her left side at about 40 degrees. Her arms and hands sit right of the centre line; the open case runs on a diagonal to the lower left; shelves blur behind on one side.
CROP SAFETY: A tall tile that keeps the middle 81% both ways (74% of the height on phones). Keep the back, shoulders and hands inside that area, a little off the centre line.
LIGHT: Cool daylight from the left on her hands and sleeve, soft shadow inside the case.
COLOUR: From about #B8B3B8 at the top of the frame to about #332F35 at the bottom.
PEOPLE: One adult, cropped at the shoulders so only her upper arms, forearms and hands show. No face, chin or head. Natural hands with five fingers each.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) she closes one latch with her thumb; (b) she ties the tag to the handle.
```

### 61. Kit case leaving through the door, from behind

File name: `61-kit-case-leaving-through-the-door-from-behind` (add .jpg, .png or .webp). Used on: Rent page, wide photo between sections. Generate at 21:9. State: on the site, fine.

```text
A realistic photograph, 21:9 ultra-wide landscape. A renter wheeling a hard black rolling kit case out of the shop's open front door onto the street on a bright morning, seen from inside and from behind.
SCENE: Mid-stride on the step, one hand on the case handle, a tripod bag on the other shoulder. Outside, pavement and opposite brick bright; inside, the counter end and returned cases in shadow.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Hip height from the far end of the counter, 30 degrees to the doorway so the frame runs on a diagonal. Doorway and person slightly left of the centre point; dark interior at the left edge, shelving on the right third. The case tilted on its wheels.
CROP SAFETY: On computers a wide band that keeps the middle 76% of the height; phones cut it to 4:3 and keep only the middle 48% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, calm surroundings out to both sides.
LIGHT: Cool daylight pouring through the door, interior two stops darker; a soft rim on shoulders and case, detail held.
COLOUR: From about #C4C2BC at the top of the frame to about #4A4743 at the bottom.
PEOPLE: One person seen only from behind, cropped at the shoulders or head turned fully away. Dark work jacket, jeans, worn trainers, five natural fingers. No face or profile.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 21:9 ultra-wide landscape, 6048 x 2592 (2:1 if 21:9 is not offered) pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a smaller case stacked on top with a light stand strapped on; (b) the door swinging shut, only case wheels and bright doorway sharp.
```

# Batch 10: The repair bench (photos 62 to 65)

One basement room: oak bench, green mat, green desk lamp, wooden drawers.

### 62. Repair room downstairs, bench lamp on

File name: `62-repair-room-downstairs-bench-lamp-on` (add .jpg, .png or .webp). Used on: Repairs page, wide photo under the title. Generate at 21:9. State: on the site, fine.

```text
A realistic photograph, 21:9 ultra-wide landscape. The small repair room under the shop, seen across the oak workbench, desk lamp lit over a half-dismantled camera.
SCENE: No one at the bench. On the green mat: a 35mm SLR with its top plate off, a tray of tiny screws, spanner wrenches, a blower, a loupe. Behind: small wooden drawers with brass pulls, a grey shutter tester with a dark blank screen, a collimator. Far right, a darkroom door ajar with faint red safelight.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seated height, 30 degrees across the bench so its edge runs on a diagonal. Lamp pool and camera slightly left of the centre point; the room falls into shadow both sides. Tools at mixed angles, never in rows.
CROP SAFETY: On computers a wide band that keeps the middle 76% of the height; phones cut it to 4:3 and keep only the middle 48% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, calm surroundings out to both sides.
LIGHT: The lamp is the main light: a warm close pool, soft falloff into brown shadow; a little cool light down the stairs at far left. The safelight is the one red accent.
COLOUR: From about #8F8A80 at the top of the frame to about #2A2824 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 21:9 ultra-wide landscape, 6048 x 2592 (2:1 if 21:9 is not offered) pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) lamp swung lower, a tighter pool; (b) darkroom door shut, only the lamp.
```

### 63. Open shutter assembly under a lamp

File name: `63-open-shutter-assembly-under-a-lamp` (add .jpg, .png or .webp). Used on: About page, services panels. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. An open camera shutter assembly on a repair bench under a desk lamp: thin blades, small springs and brass gears exposed.
SCENE: On the green cutting mat. A dish with tiny screws, fine tweezers and a loupe sit around it. The camera's top cover lies off to one side.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Seen at about 40 degrees from the front left. The lamp's arm and shade come down just right of the centre line so the narrow crop shows lamp above and shutter below; tools spread unevenly to the left.
CROP SAFETY: Fills a panel that opens and closes. Closed, it is a tall sliver keeping only the middle 19% of the width; on phones it is a wide strip keeping the middle 39% of the height. Put one strong part of the subject where those two bands cross, just left or right of the exact centre, and let the story spread sideways. White text covers the lower third: keep it darker and calm.
LIGHT: One warm pool of lamp light on the mechanism, the rest of the bench falling into shadow, lower third dark.
COLOUR: From about #C2BDB3 at the top of the frame to about #3B362F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the lamp lower and the pool of light smaller; (b) a wider view with the drawer unit behind.
```

### 64. Repair bench, loupe and screwdrivers

File name: `64-repair-bench-loupe-and-screwdrivers` (add .jpg, .png or .webp). Used on: About page, inside the opening statement. Generate at 3:2. State: on the site, fine.

```text
A realistic photograph, 3:2 landscape. A magnifying loupe and three small screwdrivers on a green cutting mat.
SCENE: The repair bench downstairs. The loupe stands upright; the screwdrivers lie fanned at uneven angles. One brass gear beside them.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: The loupe sits right of the centre point, the screwdrivers pointing in from the lower left on a diagonal; clear mat around them.
CROP SAFETY: Shown very small, about 110 pixels wide, as a rounded pill inside a sentence, keeping the middle 57% of the height and 81% of the width. One bold, simple subject in the middle band, strong light and dark shapes, nothing fussy.
LIGHT: Warm desk lamp from the upper left, hard small highlights on the steel, dark surround.
HEADLINE: This picture sits inside the sentence "fix what is wrong with them on the bench downstairs". It only has to say: fine repair tools.
COLOUR: From about #B4B8B6 at the top of the frame to about #373B3B at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:2 landscape, 4800 x 3200 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the loupe lying on its side; (b) tweezers in place of one screwdriver.
```

### 65. Tomasz at the bench, head down over a shutter

File name: `65-tomasz-at-the-bench-head-down-over-a-shutter` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4. State: on the site, fine.

```text
A realistic photograph, 3:4 portrait. A technician bent over a camera shutter at the repair bench, seen from behind his right shoulder.
SCENE: He has short grey-brown hair, a navy apron over a pale shirt, and holds fine tweezers in one hand and a small screwdriver in the other. The opened camera sits on the green mat under the desk lamp.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Over-the-shoulder view from behind and above, about 40 degrees off the line of the bench. His shoulder and the back of his head fill the upper right, out of focus; his hands and the camera sit left of the centre line, sharp. The lamp arm crosses the top left corner.
CROP SAFETY: A tall tile that keeps the middle 81% both ways (74% of the height on phones). Keep the back, shoulders and hands inside that area, a little off the centre line.
LIGHT: One warm pool from the desk lamp on his hands and the mechanism, the room dark behind.
COLOUR: From about #B3B6B5 at the top of the frame to about #2E3231 at the bottom.
PEOPLE: One adult, seen from behind and above. Only the back of his head, one shoulder and his hands show. No face or profile is visible; it is completely turned away and hidden. Natural hands with five fingers each.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) he holds a loupe to the mechanism with his head even lower; (b) closer on the hands with the shoulder only a dark shape.
```

# Batch 11: One Olympus, ten working days (photos 66 to 70)

The same Olympus OM-1 goes through all five steps of a repair. Use the first photo as the reference for the other four.

### 66. An Olympus on the counter for a free assessment

File name: `66-an-olympus-on-the-counter-for-a-free-assessment` (add .jpg, .png or .webp). Used on: Repairs page, ten working days. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. An Olympus OM-1 being looked at across the shop counter, a technician pointing at the shutter dial while its owner watches.
IDENTITY: This is an Olympus OM-1: a small, silver-topped, black-bodied 35mm SLR with a rounded prism and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: On the grey linoleum counter. The technician wears a navy apron and holds the camera steady with one hand; the owner's hands rest on the counter edge. A blank paper ticket and a pen lie beside it.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the end of the counter at about 30 degrees; camera and pointing hand left of the centre point, the second pair of hands further back on the right.
CROP SAFETY: Shown small in a row of five steps, keeping the middle 77% both ways. One clear subject inside the middle 55% of the frame, a little off the centre point, readable at 220 pixels wide.
LIGHT: Cool window light from the left, warm cabinets behind.
COLOUR: From about #C4C6C4 at the top of the frame to about #3A3D3F at the bottom.
PEOPLE: Two people, hands and forearms only, cropped well below the shoulders. Natural hands with five fingers each. No faces or heads.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a loupe held to the lens; (b) the technician listening to the shutter, only hands and camera in frame.
```

### 67. The Olympus with its repair ticket tied on

File name: `67-the-olympus-with-its-repair-ticket-tied-on` (add .jpg, .png or .webp). Used on: Repairs page, ten working days. Generate at 4:3. State: on the site, fine. Attach photo 66 as the reference image.

```text
A realistic photograph, 4:3 landscape. An Olympus OM-1 lying on the counter with a blank paper ticket tied to its strap lug, waiting for its owner to say yes.
IDENTITY: This is an Olympus OM-1: a small, silver-topped, black-bodied 35mm SLR with a rounded prism and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 66, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey counter beside a closed notebook and a pencil. The ticket is plain cream card with nothing written on it. The camera is closed and untouched.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From above at about 45 degrees; camera right of the centre point and turned 30 degrees, the ticket trailing to the lower left on its string.
CROP SAFETY: Shown small in a row of five steps, keeping the middle 77% both ways. One clear subject inside the middle 55% of the frame, a little off the centre point, readable at 220 pixels wide.
LIGHT: Late window light from the left, long soft shadows.
COLOUR: From about #C4C6C4 at the top of the frame to about #3A3D3F at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) in a shallow tray with a second ticket; (b) the pencil resting on the ticket.
```

### 68. The Olympus opened on the bench, top plate off

File name: `68-the-olympus-opened-on-the-bench-top-plate-off` (add .jpg, .png or .webp). Used on: Repairs page, ten working days. Generate at 4:3. State: on the site, fine. Attach photo 66 as the reference image.

```text
A realistic photograph, 4:3 landscape. An Olympus OM-1 on the repair bench with its silver top plate off, small brass gears and springs showing.
IDENTITY: This is an Olympus OM-1: a small, silver-topped, black-bodied 35mm SLR with a rounded prism and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 66, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the green cutting mat. The top plate lies upside down beside it, screws in a small dish, a fine screwdriver and tweezers near. A grey shutter tester with a dark blank screen stands behind.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the front left at about 40 degrees; camera left of the centre point, tools spread unevenly to the right.
CROP SAFETY: Shown small in a row of five steps, keeping the middle 77% both ways. One clear subject inside the middle 55% of the frame, a little off the centre point, readable at 220 pixels wide.
LIGHT: One warm pool of desk lamp light, the rest of the bench falling into shadow.
COLOUR: From about #B8B1A6 at the top of the frame to about #3E3934 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the camera clamped in front of the shutter tester; (b) closer on the gears.
```

### 69. A test roll drying in the darkroom

File name: `69-a-test-roll-drying-in-the-darkroom` (add .jpg, .png or .webp). Used on: Repairs page, ten working days. Generate at 4:3. State: on the site, fine. Attach photo 66 as the reference image.

```text
A realistic photograph, 4:3 landscape. A freshly developed strip of 35mm negatives hanging to dry from a clip, the Olympus OM-1 it was shot with standing below.
IDENTITY: This is an Olympus OM-1: a small, silver-topped, black-bodied 35mm SLR with a rounded prism and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 66, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: The small darkroom with the ordinary light on. One long strip hangs with a slight curl, its frames too small to make out; a second clip is empty. The camera stands on a steel shelf underneath.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From slightly below at about 30 degrees; the strip crosses the upper frame left of the centre point, the camera lower right.
CROP SAFETY: Shown small in a row of five steps, keeping the middle 77% both ways. One clear subject inside the middle 55% of the frame, a little off the centre point, readable at 220 pixels wide.
LIGHT: A plain warm bulb behind the film so the negatives glow, dim shelves around.
COLOUR: From about #8F8A80 at the top of the frame to about #2A2824 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a magnifier lying on a small light panel with the strip on it; (b) two strips at different lengths.
```

### 70. The Olympus handed back in a paper bag

File name: `70-the-olympus-handed-back-in-a-paper-bag` (add .jpg, .png or .webp). Used on: Repairs page, ten working days. Generate at 4:3. State: on the site, fine. Attach photo 66 as the reference image.

```text
A realistic photograph, 4:3 landscape. A customer taking an Olympus OM-1 back at the counter, lifting it from an open brown paper bag.
IDENTITY: This is an Olympus OM-1: a small, silver-topped, black-bodied 35mm SLR with a rounded prism and a 50mm lens. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
REFERENCE: The very same item as photo 66, attached as the reference image: same colour, lens, wear and parts. Only the viewpoint, setting and what is described here change.
SCENE: On the grey linoleum counter. The bag is plain with no print. The customer wears a mustard raincoat with the sleeve wet from rain; a small envelope for the scans lies beside the bag, blank.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From behind the customer's left arm at about 40 degrees; camera and hands right of the centre point, the sleeve filling the lower left.
CROP SAFETY: Shown small in a row of five steps, keeping the middle 77% both ways. One clear subject inside the middle 55% of the frame, a little off the centre point, readable at 220 pixels wide.
LIGHT: Cool rainy daylight from the left, warm cabinet blur ahead.
COLOUR: From about #C4C6C4 at the top of the frame to about #3A3D3F at the bottom.
PEOPLE: One person, arms, hands and part of the raincoat only, cropped below the shoulders and seen from behind. Five natural fingers on each hand. No face, chin or head.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the strap going over a wrist; (b) the camera already at chest height, seen from behind the arm.
```

# Batch 12: Fungus, before and after (photos 71 to 72)

Two photos that must line up exactly. Make the before photo first and edit it into the after photo.

### 71. Lens with fungus, before cleaning

File name: `71-lens-with-fungus-before-cleaning` (add .jpg, .png or .webp). Used on: Repairs page, before and after slider. Generate at 16:9. State: on the site, fine.

```text
A realistic photograph, 16:9 landscape. The front of a 50mm camera lens with fungus inside the glass: fine white branching threads spreading from the edge and a milky haze over one side.
IDENTITY: This is a Pentax Super Takumar 50mm: an old all-black metal lens with a scalloped focus ring. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: The lens stands on its rear cap on the green cutting mat, lit from behind so the fungus threads glow. Dust on the barrel. Nothing else on the mat.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Fixed viewpoint for the pair: camera 30 degrees off the lens axis and 25 degrees above, the lens a little left of the centre point and large enough that its glass crosses the vertical middle of the frame. Bench edge on a diagonal in the upper right.
CROP SAFETY: Shown at 16:9 with a slider that wipes from before to after, keeping the middle 74% of the height and 81% of the width. The lens glass must cross the vertical middle of the frame so both halves of the slider show glass.
LIGHT: A small lamp behind and to the right shining through the glass, darker bench around.
PAIR: This is the before photo of a before and after pair. The after photo must match it exactly: same lens, same position, same viewpoint, same light, same background. Generate this one first and use it as the reference image for the after photo.
COLOUR: From about #8E8B7E at the top of the frame to about #2B2A25 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) heavier fungus reaching the middle of the glass; (b) haze only, with a few threads at the rim.
```

### 72. Same lens after cleaning

File name: `72-same-lens-after-cleaning` (add .jpg, .png or .webp). Used on: Repairs page, before and after slider. Generate at 16:9. State: on the site, fine. Attach photo 71 as the reference image.

```text
A realistic photograph, 16:9 landscape. The front of the same 50mm camera lens after cleaning: perfectly clear glass with clean coating reflections and no haze, threads or dust inside.
IDENTITY: This is a Pentax Super Takumar 50mm: an old all-black metal lens with a scalloped focus ring. It must be recognisable at a glance as that exact item, never another make or model, and nothing else in the frame may compete with it.
SCENE: The lens stands on its rear cap on the green cutting mat in exactly the same spot, lit from behind. Barrel wiped clean. Nothing else on the mat.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Fixed viewpoint for the pair: camera 30 degrees off the lens axis and 25 degrees above, the lens a little left of the centre point and large enough that its glass crosses the vertical middle of the frame. Bench edge on a diagonal in the upper right.
CROP SAFETY: Shown at 16:9 with a slider that wipes from before to after, keeping the middle 74% of the height and 81% of the width. The lens glass must cross the vertical middle of the frame so both halves of the slider show glass.
LIGHT: A small lamp behind and to the right shining through the glass, darker bench around.
PAIR: This is the after photo of a before and after pair. It must match the before photo exactly: same lens, position, viewpoint, light and background. Only the glass changes, from fungus and haze to clean. Use the before photo as the reference image.
COLOUR: From about #C3C8CB at the top of the frame to about #30363A at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 16:9 landscape, 5120 x 2880 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a stronger purple coating reflection; (b) the aperture closed two stops so the blades show through the clean glass.
```

# Batch 13: The shop through the years (photos 73 to 78)

The timeline on the About page, plus the darkroom portrait. The darkroom in the two darkroom photos is the same room, once in white light and once in red.

### 73. 2014, twenty cameras on a market table

File name: `73-2014-twenty-cameras-on-a-market-table` (add .jpg, .png or .webp). Used on: About page, timeline. Generate at 4:3. State: replace.

```text
A realistic photograph, 4:3 landscape. A folding table with about twenty second-hand cameras at a Sunday street market in east London, the seller, a Black woman with short natural hair, seen from behind.
SCENE: About twenty old cameras, spread loosely with cloth showing between them, on one folding table. She has short natural black hair, brown skin and a dark green coat. Wet pavement, brick behind, other stalls far away and out of focus.
PLACE: A Sunday street market off Brick Lane, east London: brick walls, worn pavement, plain canvas canopies. Nothing written anywhere.
COMPOSITION: From behind the seller's right side at about 40 degrees; the seller left of the centre line, the table running away on a diagonal to the right.
CROP SAFETY: Shown at 4:3 beside the year, keeping the middle 77% both ways. Keep the subject inside the middle 60% of the frame, a little off the centre point.
LIGHT: Flat, cold morning light under a pale canopy.
COLOUR: From about #C7C9C6 at the top of the frame to about #4F5254 at the bottom.
PEOPLE: One adult, seen from behind from the waist up, head turned fully away. No face or profile. Anyone in the background is a distant soft shape facing away.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) rain beading on the cloth edge; (b) closer on the cameras, only the sleeve in frame.
```

### 74. 2016, the empty shop with keys on the counter

File name: `74-2016-the-empty-shop-with-keys-on-the-counter` (add .jpg, .png or .webp). Used on: About page, timeline. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. The narrow shop on the day it was taken over: bare, dusty, one bunch of keys on the counter.
SCENE: The same room as the finished shop but empty: plaster walls with old marks, no cabinets yet, the long oak-fronted counter under a dust sheet pulled half off, a stepladder, stairs going down at the back.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From just inside the door at about 25 degrees to the counter; keys and bare counter end right of the centre point, the room receding on the left.
CROP SAFETY: Shown at 4:3 beside the year, keeping the middle 77% both ways. Keep the subject inside the middle 60% of the frame, a little off the centre point.
LIGHT: Hard winter daylight through the dirty window on the left, dust in the air.
COLOUR: From about #C9CCCB at the top of the frame to about #4A4E50 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) paint tins by the wall; (b) looking down the basement stairs with a work lamp at the bottom.
```

### 75. 2019, two cupboards of cinema kit

File name: `75-2019-two-cupboards-of-cinema-kit` (add .jpg, .png or .webp). Used on: About page, timeline. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. Two mismatched old cupboards standing open, packed with the first cinema cameras, lenses and cables for hire.
SCENE: One cupboard is grey steel, the other oak, different heights. Black cases, coiled cables and a few lenses fill them unevenly; one case is out on the concrete floor.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: About 35 degrees from the left; the taller cupboard left of the centre point, its door swung toward us, the lower one behind on the right.
CROP SAFETY: Shown at 4:3 beside the year, keeping the middle 77% both ways. Keep the subject inside the middle 60% of the frame, a little off the centre point.
LIGHT: Cool daylight from the left, a bare bulb inside one cupboard.
COLOUR: From about #A9AEB1 at the top of the frame to about #2E3236 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) a hire bag half packed on the floor; (b) closer on one shelf.
```

### 76. 2022, the new darkroom with the light on

File name: `76-2022-the-new-darkroom-with-the-light-on` (add .jpg, .png or .webp). Used on: About page, timeline. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. The small basement darkroom just finished, white light on: enlarger, sink and three empty trays.
SCENE: The same darkroom as in the red safelight photo. Clean trays in white, grey and pale red, an enlarger with its cover off, a drying line with empty clips, fresh paint, one bottle rack.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the doorway at about 30 degrees; enlarger right of the centre point, sink running away to the left.
CROP SAFETY: Shown at 4:3 beside the year, keeping the middle 77% both ways. Keep the subject inside the middle 60% of the frame, a little off the centre point.
LIGHT: One plain ceiling bulb, slightly warm, with soft shadows under the sink.
COLOUR: From about #B8B3A8 at the top of the frame to about #3A3733 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) the safelight on as well, a red edge on the wall; (b) closer on the enlarger and one tray.
```

### 77. 2026, three repair benches after hours

File name: `77-2026-three-repair-benches-after-hours` (add .jpg, .png or .webp). Used on: About page, timeline. Generate at 4:3. State: on the site, fine.

```text
A realistic photograph, 4:3 landscape. Three repair benches in one basement workshop after hours, two dark and one lamp still on.
SCENE: The same repair room as the other bench photos, now with a third bench. Each bench is different: one tidy, one crowded with drawers, one with a covered camera. Stools pushed out at odd angles. A row of waiting cameras with blank tickets on a high shelf.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: From the foot of the stairs at about 35 degrees; the lit bench left of the centre point, the other two receding to the right at uneven distances.
CROP SAFETY: Shown at 4:3 beside the year, keeping the middle 77% both ways. Keep the subject inside the middle 60% of the frame, a little off the centre point.
LIGHT: One green desk lamp, cool light from the stairs, brown shadow elsewhere.
COLOUR: From about #B8B1A6 at the top of the frame to about #3E3934 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 4:3 landscape, 4800 x 3600 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) all three lamps on; (b) from the far end, looking back to the stairs.
```

### 78. Callum under red safelight, from behind

File name: `78-callum-under-red-safelight-from-behind` (add .jpg, .png or .webp). Used on: About page, team. Generate at 3:4. State: replace.

```text
A realistic photograph, 3:4 portrait. A man working in a darkroom under red safelight, seen from behind, lifting a sheet of photo paper from a tray with tongs.
SCENE: A small darkroom with three trays in a sink, an enlarger to one side and strips of film hanging on a line. He wears a dark t-shirt and has short hair. The paper is still blank white.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera directly behind him. He stands right of the centre line, head turned to the far side so only hair and the back of his neck show, no ear, cheek or nose; one arm out over the trays to the left; the sink runs away on a diagonal.
CROP SAFETY: A tall tile that keeps the middle 81% both ways (74% of the height on phones). Keep the back, shoulders and hands inside that area, a little off the centre line.
LIGHT: Only red safelight from above and left, so the whole picture is deep red and near-black with soft detail in the shadows. This is the one photo where red is the main colour.
COLOUR: From about #B68E86 at the top of the frame to about #3A2522 at the bottom.
PEOPLE: One adult, seen from behind from the waist up. Only the back of his head, his shoulders and one arm show. No face, no profile.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 3:4 portrait, 3600 x 4800 pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) he is hanging a strip of film on the line with both hands raised; (b) seen from further back through the darkroom doorway.
```

# Batch 14: Street and link preview (photos 79 to 80)

Same morning light and colour as the shop photos.

### 79. Side street walk from the station, morning

File name: `79-side-street-walk-from-the-station-morning` (add .jpg, .png or .webp). Used on: Contact page, wide photo under the title. Generate at 21:9. State: on the site, fine.

```text
A realistic photograph, 21:9 ultra-wide landscape. A quiet cobbled side street in Shoreditch early on a weekday, on the walk from the station to the shop. Outdoors; the shop itself is not shown.
SCENE: Victorian yellow-brick warehouses with sash windows, a brick railway arch with its shutter down, wet granite setts after rain, a few iron bollards, one young plane tree. Shopfronts painted plain dark with nothing written. No cars.
PLACE: Outdoors in Shoreditch, east London: Victorian yellow-brown brick, dark painted timber shopfronts with nothing written on them, worn stone and wet pavement.
COMPOSITION: Pavement height, the street curving away left on a diagonal. The arch takes the right third, the brightest wet cobbles sit slightly left of the centre point, the far end fades into haze. Bollards and windows unevenly spaced.
CROP SAFETY: On computers a wide band that keeps the middle 76% of the height; phones cut it to 4:3 and keep only the middle 48% of the width. Keep the subject inside the middle 40% of the width, a little off the centre point, calm surroundings out to both sides.
LIGHT: Low cool sun after rain catching the wet setts and upper windows; street level in soft blue shadow.
COLOUR: From about #C7C9C6 at the top of the frame to about #4F5254 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 21:9 ultra-wide landscape, 6048 x 2592 (2:1 if 21:9 is not offered) pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) light drizzle, puddles between the setts; (b) a black cargo bike against the brick, no rider, blank box.
```

### 80. Link preview picture

File name: `80-share-image` (add .jpg, .png or .webp). Used on: Link previews. Generate at 1.91:1. State: on the site, fine.

```text
A realistic photograph, 1.91:1 wide landscape. A chrome 35mm rangefinder camera on the shop counter with the camera shop soft behind it.
SCENE: The camera sits on the dark grey linoleum counter with its strap trailing. Behind it, out of focus, the warm glass cabinets and the cool window.
PLACE: Blumeberg Camera Works, a narrow independent camera shop in Shoreditch, east London. Pale lime-plastered walls with hairline cracks, scuffed poured concrete floor, a long counter with a dark grey linoleum top and oak front, steel-framed glass cabinets with warm strip lights, black steel shelving, one large window on the left giving cool daylight. Downstairs, the repair room: oak workbench, green cutting mat, green desk lamp, small wooden drawers.
COMPOSITION: Camera turned about 35 degrees and placed right of the centre point; the left half is soft shop background with the cabinets receding on a diagonal.
CROP SAFETY: Shown when a link to the site is shared. Some apps crop it to a square that keeps the middle 52% of the width. Keep the camera inside that area, off the centre point, calm background on both sides.
LIGHT: Cool window light from the left on the camera, warm cabinet glow behind.
COLOUR: From about #C9CBC7 at the top of the frame to about #4B4E50 at the bottom.
PEOPLE: None. No people, hands, reflections of people or silhouettes anywhere in the frame.
STYLE: Editorial documentary photograph, as a working photographer would take of a place they know well. Full-frame camera, prime lens, real depth of field, window light from one side with a little warm tungsten. Restrained, slightly cool colour: graphite, warm grey, brushed metal, worn black paint, pale plaster, oak, and at most one small safelight-red accent (about #C9412F). Moderate contrast, shadows that hold detail, fine grain like ISO 400 colour film. Honest wear: brassing, fine scratches, dust, a fingerprint on glass.
REALISM: Believable as an unretouched photograph. No plastic, waxy or airbrushed surfaces, HDR halos, oversharpening or fake bokeh discs. Every dial, ring, screw and hinge is mechanically correct; nothing melted, doubled or fused. Reflections match the room, shadows fall one way. Engraving stays tiny and soft; if it cannot be exact, leave the surface plain.
EDGE TO EDGE: The photograph fills the canvas to all four edges. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette box, and never a photo of a print or framed picture.
OUTPUT: 1.91:1 wide landscape, 2400 x 1260 (2:1 or 16:9 if 1.91:1 is not offered) pixels or the largest size offered, highest quality.
AVOID: invented or garbled lettering, signage, shop logos, watermarks, sparkle or corner marks, borders, mirrored halves, a subject on the centre line, matching pairs, tidy rows, a straight-on one-point view, a catalogue-perfect look, CGI or 3D render look, oversaturation, lens flare, heavy vignette, faces, blurred faces, portraits, extra or fused fingers, floating objects, duplicated parts, any AI artefact.
VARIATIONS: (a) dusk, with the cabinets brighter than the window; (b) a second camera very soft in the far background.
```
