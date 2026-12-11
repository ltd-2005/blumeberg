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
Every image is a tinted placeholder defined in src/data.ts. Each slot has a `label`
(also the image-prompt heading). Put the photo in public/images/ and add
`src: 'images/your-file.jpg'` to that slot. The hero background is `heroBg`.

## Swap in your .glb camera
Put the file in public/models/ and set `heroModel: 'models/camera.glb'` in `shop` in src/data.ts.
It is centred and scaled automatically. Keep it under about 5 MB with baked textures.

## Deploy to GitHub Pages
Every push to `main` runs
.github/workflows/deploy.yml, which builds the site and publishes dist/ to the `gh-pages` branch.
Pages is set in Settings > Pages to "Deploy from a branch", branch `gh-pages`, folder `/ (root)`.
Asset paths are relative and routes use the hash (#/shop), so it works under /blumeberg/ with no server config.

Forms validate and confirm but send nothing, by design.
