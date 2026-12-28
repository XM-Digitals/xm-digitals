import { ChangeDetectorRef, Component, Inject, OnDestroy, OnInit, PLATFORM_ID, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { CdnImageDirective } from '../../../../shared/directive/cdn-image.directive';
import { SeoService } from '../../../../shared/services/seo.service';
import { ListInsight } from '../../../../core/domain/insight.domain';
import { GetListInsightUsecase } from '../../../../core/usecase/get-list-insight.usecase';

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
        this.isLoading = false;
        this.updateSeoMetadata(this.listInsights);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.isLoading = false;
        this.errorMessage =
          err instanceof Error ? err.message : 'Failed to load insights.';
        this.cdr.markForCheck();
      }
    });
  }

  private updateSeoMetadata(items: ListInsight[]): void {
    const insightUrl = 'https://xmdigitals.com/insight';
    const pageTitle = 'Insights | XM Digitals';
    const pageDesc = 'Latest trends in AI, Technology, Software Architecture, and Digital Growth by XM Digitals.';

    const firstBanner = items?.[0]?.banner;
    const cleanBanner = firstBanner ? firstBanner.replace(/^\/+/, '') : 'assets/images/xm-digitals-center.png';
    const schemaImage = cleanBanner.startsWith('http')
      ? cleanBanner
      : `https://xmdigitals.com/${cleanBanner}`;

    const ogImage = schemaImage.replace(/\.webp$/i, '.jpg');

    const schemaData = [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${insightUrl}#collection`,
        "url": insightUrl,
        "name": pageTitle,
        "description": pageDesc,
        "image": schemaImage,
        "isPartOf": {
          "@id": "https://xmdigitals.com/#website"
        },
        "mainEntity": {
          "@type": "ItemList",
          "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `https://xmdigitals.com/insight/${item.slug}`,
            "name": item.title
          }))
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://xmdigitals.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Insights",
            "item": insightUrl
          }
        ]
      }
    ];

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: insightUrl,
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