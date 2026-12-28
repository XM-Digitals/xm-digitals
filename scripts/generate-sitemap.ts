import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { Environment } from '../src/environments/environment';
import { MOCK_SERVICE, MOCK_DETAIL_SERVICE } from '../src/app/data/mock/service.mock';
import { MOCK_PROJECTS } from '../src/app/data/mock/project.mock';
import { GetListInsight, ListInsight } from '../src/app/core/domain/insight.domain';

const BASE_URL = Environment.serviceSitemap.replace(/\/sitemap\.xml$/i, '');
const INSIGHT_API_URL = Environment.serviceInsight;
const TODAY = new Date().toISOString().split('T')[0];

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

/**
 * Pastikan semua URL non-root selalu memiliki trailing slash (/)
 * agar selaras dengan perilaku static hosting (GitHub Pages) & menghindari 301 redirect pada sitemap.
 */
function formatLoc(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!path || path === '/') {
    return `${cleanBase}/`;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${normalizedPath.replace(/\/+$/, '')}/`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchInsightList(): Promise<ListInsight[]> {
  const response = await fetch(INSIGHT_API_URL, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch insights from ${INSIGHT_API_URL}: HTTP ${response.status}`);
  }

  const payload = (await response.json()) as GetListInsight;

  if (!payload || payload.status?.code !== 0 || !Array.isArray(payload.data)) {
    throw new Error(`Invalid insight API payload: ${payload?.status?.message || 'UNKNOWN_ERROR'}`);
  }

  return payload.data;
}

async function generateSitemap(): Promise<void> {
  const staticPages: SitemapEntry[] = [
    { loc: '/', lastmod: TODAY, changefreq: 'weekly', priority: '1.0' },
    { loc: '/about-us', lastmod: TODAY, changefreq: 'monthly', priority: '0.6' },
    { loc: '/contact-us', lastmod: TODAY, changefreq: 'monthly', priority: '0.6' },
    { loc: '/sitemap', lastmod: TODAY, changefreq: 'monthly', priority: '0.5' },
    { loc: '/insight', lastmod: TODAY, changefreq: 'weekly', priority: '0.8' },
  ];

  // 1. Service Clusters (/services/:slug)
  const serviceClusterPages: SitemapEntry[] = MOCK_SERVICE.data.map((service) => ({
    loc: `/services/${service.slug}`,
    lastmod: TODAY,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  // 2. Sub-Services (/services/:slug/:detailSlug)
  const detailServicePages: SitemapEntry[] = MOCK_DETAIL_SERVICE.data.map((detail) => ({
    loc: `/services/${detail.slug}/${detail.detailSlug}`,
    lastmod: TODAY,
    changefreq: 'monthly',
    priority: '0.9',
  }));

  // 3. Insight Articles (/insight/:slug) -> Fetch dari Environment.serviceInsight
  const insights = await fetchInsightList();
  const insightPages: SitemapEntry[] = insights.map((article) => ({
    loc: `/insight/${article.slug}`,
    lastmod: article.date || TODAY,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  // 4. Projects (/project/:slug)
  const projectPages: SitemapEntry[] = MOCK_PROJECTS.data.map((project) => ({
    loc: `/project/${project.slug}`,
    lastmod: TODAY,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const allEntries: SitemapEntry[] = [
    ...staticPages,
    ...serviceClusterPages,
    ...detailServicePages,
    ...insightPages,
    ...projectPages,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(formatLoc(BASE_URL, entry.loc))}</loc>${entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : ''}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  // Tulis ke public/sitemap.xml (otomatis ikut ter-copy saat ng build)
  const outputPath = resolve(process.cwd(), 'public/sitemap.xml');
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, xml, 'utf-8');

  console.log(`✅ Sitemap generated with ${allEntries.length} URLs (${insightPages.length} insights) at ${outputPath}`);
}

generateSitemap().catch((err) => {
  console.error('❌ Failed to generate sitemap:', err);
  process.exit(1);
});