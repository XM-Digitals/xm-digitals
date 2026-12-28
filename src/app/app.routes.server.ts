import { RenderMode, ServerRoute } from '@angular/ssr';
import { Environment } from '../environments/environment';
import { MOCK_SERVICE, MOCK_DETAIL_SERVICE } from './data/mock/service.mock';
import { LIST_MOCK_INSIGHT } from './data/mock/insight.mock';
import { MOCK_PROJECTS } from './data/mock/project.mock';
import { GetListInsight } from './core/domain/insight.domain';

async function getInsightSlugs(): Promise<string[]> {
  try {
    const response = await fetch(Environment.serviceInsight, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = (await response.json()) as Partial<GetListInsight>;
    if (payload?.status?.code === 0 && Array.isArray(payload.data)) {
      const slugs = payload.data.map(item => item.slug).filter(Boolean);
      if (slugs.length) return slugs;
    }
  } catch (error) {
    console.warn('[prerender] Falling back to mock insight slugs:', error);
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
      const slugs = await getInsightSlugs();
      return slugs.map(slug => ({ slug }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];