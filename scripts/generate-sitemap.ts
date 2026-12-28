import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { Environment } from '../src/environments/environment';
import { MOCK_SERVICE, MOCK_DETAIL_SERVICE } from '../src/app/data/mock/service.mock';
import { LIST_MOCK_INSIGHT } from '../src/app/data/mock/insight.mock';
import { MOCK_PROJECTS } from '../src/app/data/mock/project.mock';
import { GetListInsight, ListInsight } from '../src/app/core/domain/insight.domain';

const BASE_URL = Environment.serviceSitemap.replace(/\/sitemap\.xml$/i, '');
const INSIGHT_API_URL = Environment.serviceInsight;
const OUTPUT_PATH = resolve(process.cwd(), 'public/sitemap.xml');
const REQUEST_HEADERS = {
  Accept: 'application/json',
  'User-Agent': 'XM-Digitals-Sitemap-Builder/1.0 (+https://xmdigitals.com)',
};

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

/**
 * Pastikan semua URL non-root selalu memiliki trailing slash (/) agar selaras
 * dengan static hosting (GitHub Pages) & menghindari 301 redirect pada sitemap.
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

function delay(ms: number): Promise<void> {
  return new Promise(resolveDelay => setTimeout(resolveDelay, ms));
}

async function fetchInsightList(): Promise<ListInsight[]> {
  const maxAttempts = 4;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(INSIGHT_API_URL, { headers: REQUEST_HEADERS });

      if (response.ok) {
        const payload = (await response.json()) as GetListInsight;
        if (!payload || payload.status?.code !== 0 || !Array.isArray(payload.data)) {
          throw new Error(`Invalid insight API payload: ${payload?.status?.message || 'UNKNOWN_ERROR'}`);
        }
        return payload.data;
      }

      const retryable = response.status === 429 || response.status >= 500;
      const error = new Error(`Failed to fetch insights from ${INSIGHT_API_URL}: HTTP ${response.status}`);
      if (!retryable) throw error;
      lastError = error;
    } catch (error) {
      lastError = error;
    }

    if (attempt < maxAttempts) {
      const waitMs = 1500 * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 500);
      console.warn(`[sitemap] Insight API attempt ${attempt} failed, retrying in ${waitMs}ms...`);
      await delay(waitMs);
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Failed to fetch insight list.');
}

function toInsightEntries(insights: ListInsight[]): SitemapEntry[] {
  return insights.map(article => ({
    loc: `/insight/${article.slug}`,
    lastmod: article.date || undefined,
    changefreq: 'monthly' as const,
    priority: '0.8',
  }));
}

/**
 * Fallback terakhir: baca insight dari sitemap yang sudah ada agar build tetap
 * berjalan saat API sedang gangguan, tanpa menghilangkan artikel lama.
 */
function readExistingInsightEntries(): SitemapEntry[] {
  if (!existsSync(OUTPUT_PATH)) return [];

  try {
    const existing = readFileSync(OUTPUT_PATH, 'utf8');
    const entries: SitemapEntry[] = [];

    for (const match of existing.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const block = match[1];
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim() || '';
      const path = loc.replace(/^https?:\/\/[^/]+/i, '');
      if (!/^\/insight\/[^/]+\/?$/.test(path)) continue;

      const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
      entries.push({
        loc: path,
        ...(lastmod ? { lastmod } : {}),
        changefreq: 'monthly',
        priority: '0.8',
      });
    }

    return entries;
  } catch (error) {
    console.warn('[sitemap] Unable to read existing sitemap.xml:', error);
    return [];
  }
}

async function resolveInsightEntries(): Promise<SitemapEntry[]> {
  try {
    const insights = await fetchInsightList();
    if (insights.length) {
      return toInsightEntries(insights);
    }
  } catch (error) {
    console.warn('[sitemap] Falling back to existing insight URLs:', error);
  }

  const existingEntries = readExistingInsightEntries();
  if (existingEntries.length) {
    return existingEntries;
  }

  console.warn('[sitemap] Falling back to static mock insight URLs.');
  return toInsightEntries(LIST_MOCK_INSIGHT.data);
}

async function generateSitemap(): Promise<void> {
  const staticPages: SitemapEntry[] = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/about-us', changefreq: 'monthly', priority: '0.6' },
    { loc: '/contact-us', changefreq: 'monthly', priority: '0.6' },
    { loc: '/sitemap', changefreq: 'monthly', priority: '0.5' },
    { loc: '/insight', changefreq: 'weekly', priority: '0.8' },
  ];

  // 1. Service Clusters (/services/:slug)
  const serviceClusterPages: SitemapEntry[] = MOCK_SERVICE.data.map((service) => ({
    loc: `/services/${service.slug}`,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  // 2. Sub-Services (/services/:slug/:detailSlug)
  const detailServicePages: SitemapEntry[] = MOCK_DETAIL_SERVICE.data.map((detail) => ({
    loc: `/services/${detail.slug}/${detail.detailSlug}`,
    changefreq: 'monthly',
    priority: '0.9',
  }));

  // 3. Insight Articles (/insight/:slug) -> Fetch dari Environment.serviceInsight
  const insightPages: SitemapEntry[] = await resolveInsightEntries();

  // 4. Projects (/project/:slug)
  const projectPages: SitemapEntry[] = MOCK_PROJECTS.data.map((project) => ({
    loc: `/project/${project.slug}`,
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
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, xml, 'utf-8');

  console.log(`✅ Sitemap generated with ${allEntries.length} URLs (${insightPages.length} insights) at ${OUTPUT_PATH}`);
}

generateSitemap().catch((err) => {
  console.error('❌ Failed to generate sitemap:', err);
  process.exit(1);
});
