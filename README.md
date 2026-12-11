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

1. Generate the pictures from `IMAGE-PROMPTS.md`. Save each one under its number, for example `07.png` or `07-nikon-fm2n.jpg`.
2. Put them in one folder and run `python3 tools/make-photos.py <that folder>` (needs `pip install "pillow>=11.3" numpy`).
3. Run `npm run build` (or push to `main` and let the workflow build).

The script writes AVIF and WebP files in four widths to `public/images/`, a tiny blurred preview for each, and `src/photos.json`. A slot shows its photo as soon as it is listed there; every other slot keeps its tinted block, so you can add photos a few at a time. Photo number 46 becomes `public/og.jpg`, the picture shown when the link is shared. The hero cards pick up the same photos automatically.

Quality is set per file: the smallest file that still scores 0.96 or better against the original, so nothing looks soft. Photos start loading two screens before they are scrolled to, and the rest load quietly in the background, nearest first.

## Swap in your .glb camera
Put the file in public/models/ and set `heroModel: 'models/camera.glb'` in `shop` in src/data.ts.
It is centred and scaled automatically. Keep it under about 5 MB with baked textures.

## Deploy to GitHub Pages
Every push to `main` runs
.github/workflows/deploy.yml, which builds the site and publishes dist/ to the `gh-pages` branch.
Pages is set in Settings > Pages to "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.
Asset paths are relative and routes use the hash (#/shop), so it works under /blumeberg/ with no server config.

Forms validate and confirm but send nothing, by design.
