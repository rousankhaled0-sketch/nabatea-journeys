// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import site from './src/data/site.json' with { type: 'json' };

// The live URL comes from src/data/site.json ("url").
// Change it there once your custom domain is connected.
export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  // 'file' outputs tours.html, so Cloudflare serves /tours directly (no redirect)
  build: { format: 'file' },
  vite: { plugins: [tailwindcss()] },
});
