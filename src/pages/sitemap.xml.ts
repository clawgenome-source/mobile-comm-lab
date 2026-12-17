// src/pages/sitemap.xml.ts - ゼロ依存 XML サイトマップ生成
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site.config';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const escapeXml = (str: string): string =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const nowIso = new Date().toISOString().slice(0, 10);

  const staticPages: SitemapEntry[] = [
    { loc: `${baseUrl}/`, lastmod: nowIso, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/articles/`, lastmod: nowIso, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/about/`, lastmod: nowIso, changefreq: 'monthly', priority: '0.6' },
    { loc: `${baseUrl}/privacy/`, lastmod: nowIso, changefreq: 'monthly', priority: '0.5' },
    { loc: `${baseUrl}/disclaimer/`, lastmod: nowIso, changefreq: 'monthly', priority: '0.5' },
    { loc: `${baseUrl}/contact/`, lastmod: nowIso, changefreq: 'monthly', priority: '0.5' },
  ];

  const collectionArticles = await getCollection('articles', ({ data }) => !data.draft);
  const articleEntries: SitemapEntry[] = collectionArticles.map((entry) => {
    const modDate = (entry.data.updatedDate || entry.data.pubDate).toISOString().slice(0, 10);
    return {
      loc: `${baseUrl}/articles/${entry.id}/`,
      lastmod: modDate,
      changefreq: 'weekly',
      priority: '0.8',
    };
  });

  const allEntries = [...staticPages, ...articleEntries];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>
    ${item.lastmod ? `<lastmod>${escapeXml(item.lastmod)}</lastmod>` : ''}
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
