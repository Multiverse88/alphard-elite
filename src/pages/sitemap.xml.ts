import siteData from '../data/site.json';

export function GET() {
  const canonical = siteData.seo.canonicalUrl.replace(/\/$/, '');
  const urls = [canonical, ...Object.values(siteData.pages).map(({ slug }) => `${canonical}/${slug}/`)];
  const entries = urls.map((url) => `  <url><loc>${url.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
