import type { APIRoute } from 'astro';

// Every .astro page (except 404) is listed automatically.
// New pages you add to src/pages/ show up here with no extra work.
const pages = import.meta.glob('./**/*.astro', { eager: true });

export const GET: APIRoute = ({ site }) => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(pages)
    .filter((p) => !p.includes('404') && !p.includes('['))
    .map((p) => p.replace('./', '/').replace(/index\.astro$/, '').replace(/\.astro$/, '').replace(/(.)\/$/, '$1'))
    .sort()
    .map((path) => `  <url><loc>${new URL(path, site)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
