# Blumeberg Camera Works (fictional)

**Live site: https://ltd-2005.github.io/blumeberg/**

Website for a fictional camera shop, rental room and repair bench in Shoreditch, London.
Vite + TypeScript, three.js (3D hero), GSAP (ScrollTrigger, SplitText, Flip), Lenis smooth scroll.
Two fonts, self-hosted: Anybody (display) and Geist (text).

## Run
npm install
npm run dev      # local preview
npm run build    # static site in dist/

## Swap in real photos

1. Generate the pictures from `IMAGE-PROMPTS.md`. Save each one under the file name given above its prompt (number, then name). The script goes by the name; the number only keeps the files in order.
2. Put them in one folder and run `python3 tools/make-photos.py <that folder>` (needs `pip install "pillow>=11.3"`).
3. Run `npm run build` (or push to `main` and let the workflow build).

The script writes AVIF and WebP files in six widths (four for full-screen photos) to `public/images/`, a tiny blurred preview for each, and `src/photos.json`. A slot shows its photo as soon as it is listed there; every other slot keeps its tinted block, so you can add photos a few at a time. The photo named `share-image` becomes `public/og.jpg`, the picture shown when the link is shared. `IMAGE-PROMPTS.md` and `tools/slots.json` are written by `python3 tools/build-prompts.py` from `tools/photo-list.json`, where the photos are listed in batches; numbers follow from that order. The hero cards pick up the same photos automatically. To re-encode the photos already in the site after changing the quality or widths in `tools/make-photos.py`, run `python3 tools/reencode-photos.py`.

Quality is set per file: the smallest file that still scores 0.96 or better against the original, so nothing looks soft. Photos start loading two screens before they are scrolled to, and the rest load quietly in the background, nearest first.

## The 3D camera

The hero camera is `public/models/canon-at-1.glb`, set in `src/data.ts` as `shop.heroModel`. It is "Canon AT-1 Retro Camera" by AleixoAlonso from Sketchfab, licensed CC BY 4.0, which requires the credit that sits in the site footer. Keep that credit if you keep the model.

To use another model, drop the `.glb` in `public/models/`, run `python3 tools/shrink-glb.py <in.glb> public/models/<name>.glb` to make it lighter (JPEG textures, no blending, tangents removed), then `sh tools/pack-model.sh public/models/<name>.glb` to pack it (WebP textures, meshopt geometry), then `tools/lighten-model.mjs` for smaller textures (the Canon went from 1.4 MB to 343 KB), and point `shop.heroModel` at it. Size, facing and shine are set by `MODEL` near the top of the camera section in `src/lib/hero3d.ts`. An empty `heroModel` shows the built-in stand-in camera.

## Deploy to GitHub Pages
Every push to `main` runs
.github/workflows/deploy.yml, which builds the site and publishes dist/ to the `gh-pages` branch.
Pages is set in Settings > Pages to "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.
Asset paths are relative and routes use the hash (#/shop), so it works under /blumeberg/ with no server config.

Forms validate and confirm but send nothing, by design.
