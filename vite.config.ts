import { defineConfig } from 'vite';
// the 3D camera's file (the preview build points it at a JSON copy); index.html preloads it on the home page
const heroModel = process.env.VITE_HERO_MODEL || 'models/canon-at-1.glb';
export default defineConfig({
  base: './',
  build: { target: 'es2020', chunkSizeWarningLimit: 1200 },
  plugins: [{ name: 'hero-model-preload', transformIndexHtml: (html) => html.replace('%HERO_MODEL%', heroModel) }],
});
