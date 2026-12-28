import { Injectable, Inject, PLATFORM_ID, DOCUMENT } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { formatSeoTitle, SITE_URL, toPageUrl } from './seo-schema';

export interface SeoData {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  keywords?: string;
  type?: 'website' | 'article';
  author?: string;
  robots?: string;
  /** Set false untuk halaman noindex seperti 404 agar canonical dihapus. */
  canonical?: boolean;
  schema?: Record<string, any> | Record<string, any>[];
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private isBrowser: boolean;
  private readonly SITE_URL = SITE_URL;
  private readonly BRAND_NAME = 'XM Digitals';
  private readonly DEFAULT_TITLE = 'XM Digitals | End-to-End Digital Solutions, Enhanced with AI';

  constructor(
    private router: Router,
    private titleService: Title,
    private metaService: Meta,
    @Inject(PLATFORM_ID) platformId: object,
    @Inject(DOCUMENT) private dom: Document
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  /**
   * 🎯 METHOD UTAMA: Update semua SEO dan Structured Data
   */
  update(data: SeoData): void {
    // 1. Deteksi path aktif yang aman untuk SSR/Prerender maupun Browser
    const domPath = this.dom?.location?.pathname || '/';
    const routerPath = this.router.url.split('?')[0].split('#')[0];
    const activePath = (routerPath && routerPath !== '/') ? routerPath : domPath;

    // Normalisasi: semua rute (root maupun sub-halaman) diakhiri trailing slash '/'
    const normalizedPath = activePath === '/' ? '/' : `${activePath.replace(/\/+$/, '')}/`;
    const dynamicUrl = `${this.SITE_URL}${normalizedPath}`;
    const finalUrl = data.url ? this.normalizeUrl(data.url) : dynamicUrl;

    // 2. Format Title
    const fullTitle = this.formatTitle(data.title ?? this.DEFAULT_TITLE);
    this.titleService.setTitle(fullTitle);

    // 3. Update Meta Tags (OG, Twitter, Standard)
    this.updateMetaTags({ ...data, url: finalUrl }, fullTitle);

    // 4. Update Canonical (100% sinkron dengan sitemap.xml & GitHub Pages trailing slash)
    if (data.canonical === false) {
      this.removeCanonical();
    } else {
      this.updateCanonical(finalUrl);
    }

    // 5. Update JSON-LD
    if (data.schema) {
      this.updateJsonLd(data.schema);
    } else {
      this.removeJsonLd();
    }
  }

  private updateMetaTags(data: SeoData, fullTitle: string): void {
    const description = this.clampMetaDescription(data.description || '');
    const imageUrl = this.getAbsoluteUrl(data.image || 'assets/images/xm-digitals-center.png');

    const tags: any[] = [
      // Open Graph
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:image', content: imageUrl },
      { property: 'og:type', content: data.type ?? 'website' },
      { property: 'og:site_name', content: this.BRAND_NAME },
      { property: 'og:url', content: data.url || `${this.SITE_URL}/` },

      // Twitter
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
      { name: 'twitter:card', content: 'summary_large_image' },

      // Standard SEO
      { name: 'description', content: description },
      { name: 'author', content: data.author ?? this.BRAND_NAME },
      {
        name: 'robots',
        content: data.robots ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      }
    ];

    if (data.keywords) {
      tags.push({ name: 'keywords', content: data.keywords });
    } else {
      this.metaService.removeTag("name='keywords'");
    }

    tags.forEach(tag => {
      this.metaService.updateTag(tag);
    });
  }

  private updateCanonical(url: string): void {
    this.removeCanonical();

    const link = this.dom.createElement('link');
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);
    this.dom.head.appendChild(link);
  }

  private removeCanonical(): void {
    const existingLinks = this.dom.head.querySelectorAll('link[rel="canonical"]');
    existingLinks.forEach(el => this.dom.head.removeChild(el));
  }

  private clampMetaDescription(description: string): string {
    const clean = description.replace(/\s+/g, ' ').trim();
    const maxLength = 158;
    if (clean.length <= maxLength) return clean;

    const cut = clean.slice(0, maxLength - 1);
    const lastSpace = cut.lastIndexOf(' ');
    const trimmed = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut)
      .replace(/[.,;:!?\-\s]+$/g, '');
    return `${trimmed}…`;
  }

  private updateJsonLd(schema: Record<string, any> | Record<string, any>[]): void {
    let script = this.dom.getElementById('xm-json-ld') as HTMLScriptElement | null;
    if (!script) {
      script = this.dom.createElement('script');
      script.id = 'xm-json-ld';
      script.type = 'application/ld+json';
      this.dom.head.appendChild(script);
    }
    const normalizedSchema = this.normalizeSchemaUrls(schema);
    // Escape karakter berbahaya agar konten JSON-LD tidak bisa menutup tag <script>
    const json = JSON.stringify(normalizedSchema)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
    script.text = json;
  }

  private removeJsonLd(): void {
    const script = this.dom.getElementById('xm-json-ld');
    if (script) {
      script.remove();
    }
  }

  private normalizeUrl(url: string): string {
    return toPageUrl(url);
  }

  private normalizeSchemaUrls<T>(data: T): T {
    if (typeof data === 'string') {
      return this.normalizeSchemaString(data) as unknown as T;
    }
    if (Array.isArray(data)) {
      return data.map(item => this.normalizeSchemaUrls(item)) as unknown as T;
    }
    if (data !== null && typeof data === 'object') {
      const normalizedObj: Record<string, any> = {};
      for (const [key, value] of Object.entries(data)) {
        normalizedObj[key] = this.normalizeSchemaUrls(value);
      }
      return normalizedObj as T;
    }
    return data;
  }

  private normalizeSchemaString(value: string): string {
    if (!value.startsWith(this.SITE_URL)) {
      return value;
    }

    const [baseWithQuery, hash] = value.split('#');
    const [pathname, query] = baseWithQuery.split('?');

    // Root tanpa slash tetap dinormalisasi menjadi '/'
    if (pathname === this.SITE_URL) {
      const rootPath = `${this.SITE_URL}/`;
      const rootWithQuery = query ? `${rootPath}?${query}` : rootPath;
      return hash ? `${rootWithQuery}#${hash}` : rootWithQuery;
    }

    // Pertahankan URL yang sudah berakhiran '/' atau URL file asset (.png, .webp, .jpg, dll.)
    if (pathname.endsWith('/') || /\.[a-zA-Z0-9]+$/.test(pathname)) {
      return value;
    }

    const normalizedPath = `${pathname}/`;
    const withQuery = query ? `${normalizedPath}?${query}` : normalizedPath;
    return hash ? `${withQuery}#${hash}` : withQuery;
  }

  private formatTitle(pageTitle: string): string {
    return formatSeoTitle(pageTitle);
  }

  private getAbsoluteUrl(path: string): string {
    if (path.startsWith('http')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.SITE_URL}${cleanPath}`;
  }
}
