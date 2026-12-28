import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { MOCK_SERVICE, MOCK_DETAIL_SERVICE } from './data/mock/service.mock';
import { LIST_MOCK_INSIGHT } from './data/mock/insight.mock';
import { MOCK_PROJECTS } from './data/mock/project.mock';

/**
 * Baca slug insight dari public/sitemap.xml yang dibuat oleh prebuild.
 * Dengan begitu daftar halaman prerender selalu identik dengan sitemap
 * dan tidak perlu request list API dua kali (mengurangi risiko rate limit).
 */
function getInsightSlugs(): string[] {
  try {
    const sitemapPath = resolve(process.cwd(), 'public/sitemap.xml');
    const sitemap = readFileSync(sitemapPath, 'utf8');
    const slugs = [...sitemap.matchAll(/<loc>https?:\/\/[^<]*\/insight\/([^/<]+)\/<\/loc>/g)]
      .map(match => match[1])
      .filter(Boolean);

    if (slugs.length) {
      return [...new Set(slugs)];
    }
  } catch (error) {
    console.warn('[prerender] Unable to read insight slugs from public/sitemap.xml:', error);
  }

  return LIST_MOCK_INSIGHT.data.map(item => item.slug);
}

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'insight', renderMode: RenderMode.Prerender },
  { path: 'about-us', renderMode: RenderMode.Prerender },
  { path: 'project', renderMode: RenderMode.Client },
  {
    path: 'project/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MOCK_PROJECTS.data.map(project => ({
        slug: project.slug,
      }));
    },
  },
  { path: 'contact-us', renderMode: RenderMode.Prerender },
  { path: 'sitemap', renderMode: RenderMode.Prerender },
  { path: 'error-404', renderMode: RenderMode.Prerender },

  { path: 'services', renderMode: RenderMode.Client },
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MOCK_SERVICE.data.map(service => ({
        slug: service.slug
      }));
    }
  },
  {
    path: 'services/:slug/:detailSlug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return MOCK_DETAIL_SERVICE.data.map(detail => ({
        slug: detail.slug,
        detailSlug: detail.detailSlug
      }));
    }
  },
  // {
  //   path: 'insight/category/:category',
  //   renderMode: RenderMode.Prerender,
  //   async getPrerenderParams() {
  //     const uniqueCategories = [
  //       ...new Set(LIST_MOCK_INSIGHT.data.map(item => item.slugCategory)),
  //     ];
  //     return uniqueCategories.map(category => ({ category }));
  //   },
  // },
  {
    path: 'insight/:slug',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return getInsightSlugs().map(slug => ({ slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
