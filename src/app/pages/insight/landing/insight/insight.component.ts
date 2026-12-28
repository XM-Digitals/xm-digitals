import { ChangeDetectorRef, Component, Inject, OnDestroy, OnInit, PLATFORM_ID, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { CdnImageDirective } from '../../../../shared/directive/cdn-image.directive';
import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, toImageUrl, toOgImageUrl, toPageUrl } from '../../../../shared/services/seo-schema';
import { ListInsight } from '../../../../core/domain/insight.domain';
import { GetListInsightUsecase } from '../../../../core/usecase/get-list-insight.usecase';
import { LIST_MOCK_INSIGHT } from '../../../../data/mock/insight.mock';

@Component({
  selector: 'app-insight',
  imports: [RouterLink, DatePipe, CdnImageDirective],
  templateUrl: './insight.component.html',
  styleUrl: './insight.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class InsightComponent implements OnInit, OnDestroy {
  listInsights: ListInsight[] = [];
  isLoading = false;
  errorMessage = '';
  loadedImages: Record<string, boolean> = {};

  private timers: ReturnType<typeof setTimeout>[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private seo: SeoService,
    private getListInsightUsecase: GetListInsightUsecase,
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.updateSeoMetadata([]);
    this.loadInsights();
  }

  private loadInsights(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.getListInsightUsecase.execute().pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.listInsights = Array.isArray(response?.data) ? response.data : [];
        if (!this.listInsights.length) {
          this.listInsights = LIST_MOCK_INSIGHT.data;
        }
        this.isLoading = false;
        this.updateSeoMetadata(this.listInsights);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        // Fallback ke konten mock agar halaman insight tetap berisi saat API gangguan.
        this.listInsights = LIST_MOCK_INSIGHT.data;
        this.isLoading = false;
        this.errorMessage = '';
        this.updateSeoMetadata(this.listInsights);
        this.cdr.markForCheck();
        console.warn('Failed to load insights, using fallback data:', err);
      }
    });
  }

  private updateSeoMetadata(items: ListInsight[]): void {
    const pagePath = '/insight/';
    const pageTitle = formatSeoTitle('Insights');
    const pageDesc = 'Latest trends in AI, Technology, Software Architecture, and Digital Growth by XM Digitals.';
    const schemaImage = toImageUrl(items?.[0]?.banner);
    const ogImage = toOgImageUrl(schemaImage);

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      type: 'CollectionPage',
      image: schemaImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Insights', path: pagePath },
      ],
      pageOverrides: {
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: toPageUrl(`/insight/${item.slug}/`),
            name: item.title,
          })),
        },
      },
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: toPageUrl(pagePath),
      schema: schemaData
    });
  }

  onImageLoad(slug?: string): void {
    if (!slug) return;

    if (isPlatformBrowser(this.platformId)) {
      const timer = setTimeout(() => {
        this.loadedImages[slug] = true;
        this.cdr.markForCheck();
      }, 800);
      this.timers.push(timer);
    } else {
      this.loadedImages[slug] = true;
    }
  }

  onImageError(slug?: string): void {
    if (slug) {
      this.loadedImages[slug] = true;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.timers.forEach(timer => clearTimeout(timer));
  }
}