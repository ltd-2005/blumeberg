import { defineConfig } from 'vite';
// the 3D camera's file (the preview build points it at a JSON copy); index.html preloads it on the home page
const heroModel = process.env.VITE_HERO_MODEL || 'models/canon-at-1.glb';
export default defineConfig({
  base: './',
  build: { target: 'es2020', chunkSizeWarningLimit: 1200 },
  plugins: [
    { name: 'hero-model-preload', transformIndexHtml: (html) => html.replace('%HERO_MODEL%', heroModel) },
    // the page's stylesheet goes into the body, just after the inline welcome screen: a stylesheet there only holds back what comes
    // after it, so the browser paints the welcome screen at once instead of showing nothing until the stylesheet has downloaded
    { name: 'css-after-welcome', enforce: 'post', transformIndexHtml: { order: 'post', handler: (html) => {
      const links = html.match(/<link rel="stylesheet"[^>]*>\n?/g) || [];
      if (!links.length || !html.includes('<!-- page-css -->')) return html;
      links.forEach((l) => (html = html.replace(l, '')));
      return html.replace('<!-- page-css -->', links.map((l) => l.trim()).join('\n'));
    } } },
  ],
});
