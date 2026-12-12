import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import data from '../data/peptides.json';
import coaLots from '../../data/coa-lots.json';
import { COMPARISONS } from '../lib/comparisons';
import { CATEGORY_PAGES } from '../lib/categories';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://dchemi.com';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const products = (data.products as any[]) || [];

  // Product pages use the data timestamp as lastmod, not the build date,
  // otherwise every CI build claims all 119 products changed.
  const dataDate = String((data as any).generatedAt || '').slice(0, 10) || today;

  // Sort articles deterministically so repeated builds emit identical output
  const posts = (await getCollection('peppedia')).sort(
    (a, b) =>
      b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.id.localeCompare(b.id)
  );

  const staticPages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/products', priority: '0.95', changefreq: 'weekly' },
    { loc: '/peptides', priority: '0.85', changefreq: 'weekly' },
    ...CATEGORY_PAGES.map((c) => ({
      loc: `/peptides/${c.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
    })),
    { loc: '/compare', priority: '0.8', changefreq: 'monthly' },
    { loc: '/peppedia', priority: '0.85', changefreq: 'weekly' },
    { loc: '/qualitycoa', priority: '0.7', changefreq: 'monthly' },
    { loc: '/coa', priority: '0.65', changefreq: 'monthly' },
    { loc: '/aboutcompliance', priority: '0.6', changefreq: 'monthly' },
    { loc: '/rfq', priority: '0.8', changefreq: 'monthly' },
    { loc: '/shippingreturns', priority: '0.5', changefreq: 'yearly' },
    { loc: '/terms', priority: '0.4', changefreq: 'yearly' },
    { loc: '/privacy', priority: '0.4', changefreq: 'yearly' },
  ];

  const comparisons = COMPARISONS.map((c) => c.pair);

  const urls = [
    ...staticPages.map(
      (p) => `  <url>
    <loc>${SITE}${p.loc}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    ),
    ...products.map((p) => {
      const spec = p.specs?.[0]?.label ?? '';
      const image =
        p.imageUrl
          ? `    <image:image>
      <image:loc>${SITE}${p.imageUrl}</image:loc>
      <image:title>${escapeXml(`${p.name} ${spec} vial`)}</image:title>
      <image:caption>${escapeXml(`${p.name} ${spec} research vial, ${p.shortCode} short code, catalogue pack size.`)}</image:caption>
    </image:image>
`
          : '';
      return `  <url>
    <loc>${SITE}/peptides/${p.slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.75</priority>
${image}  </url>`;
    }),
    ...comparisons.map(
      (pair) => `  <url>
    <loc>${SITE}/compare/${pair}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
    ),
    ...posts.map(
      (post) => `  <url>
    <loc>${SITE}/peppedia/${post.id}</loc>
    <lastmod>${(post.data.updatedAt ?? post.data.publishedAt).toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    ),
    // Specification sheets: one per product, lastmod from the file itself.
    ...(() => {
      const dir = join(process.cwd(), 'public', 'documents', 'specifications');
      let files: string[] = [];
      try {
        files = readdirSync(dir).filter((f) => f.endsWith('.pdf'));
      } catch {
        return [] as string[];
      }
      return files.sort().map((f) => {
        const stamp = new Date(statSync(join(dir, f)).mtime).toISOString().slice(0, 10);
        return `  <url>
    <loc>${SITE}/documents/specifications/${f}</loc>
    <lastmod>${stamp}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>`;
      });
    })(),
    // Certificates of analysis: PDFs are indexable and this is the only machine
    // readable list of them. lastmod is the lot's analysis date.
    ...Object.values(coaLots as Record<string, { lot: string; url: string; analysisDate?: string }>).map(
      (c) => `  <url>
    <loc>${SITE}${c.url}</loc>
    <lastmod>${(c.analysisDate ?? dataDate).replace(/\//g, '-')}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.6</priority>
  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
