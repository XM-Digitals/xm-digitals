import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { HeroComponent } from '../../components/hero/hero.component';
import { ShareButtonsComponent } from '../../../../shared/components/share-buttons/share-buttons.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { Insight } from '../../../../core/domain/insight.domain';
import { GetInsightDetailUsecase } from '../../../../core/usecase/get-insight-detail.usecase';

@Component({
  selector: 'app-detail-insight',
  imports: [RouterLink, HeroComponent, ShareButtonsComponent],
  templateUrl: './detail-insight.component.html',
  styleUrl: './detail-insight.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class DetailInsightComponent implements OnInit, OnDestroy {
  insight?: Insight;
  isLoading = false;
  errorMessage = '';

  private destroy$ = new Subject<void>();

  constructor(
    private seo: SeoService,
    private route: ActivatedRoute,
    private router: Router,
    private getInsightDetailUsecase: GetInsightDetailUsecase,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const slug = params.get('slug')?.trim();

      if (!slug) {
        this.router.navigate(['/']);
        return;
      }

      this.loadInsightDetail(slug);
    });
  }

  private loadInsightDetail(slug: string): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.insight = undefined;
    this.cdr.markForCheck();

    this.getInsightDetailUsecase.execute({ slug }).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response) => {
        this.isLoading = false;
        const detailItem = Array.isArray(response?.data)
          ? response.data[0]
          : undefined;

        if (!detailItem) {
          this.cdr.markForCheck();
          this.router.navigate(['/']);
          return;
        }

        this.insight = detailItem;
        this.seoUpdate(this.insight);
        this.cdr.markForCheck();
      },
      error: (err: unknown) => {
        this.isLoading = false;
        this.errorMessage =
          err instanceof Error ? err.message : 'Failed to load insight detail.';
        this.cdr.markForCheck();
        this.router.navigate(['/']);
      }
    });
  }

  private seoUpdate(insight: Insight): void {
    if (!insight) return;

    const articleUrl = `https://xmdigitals.com/insight/${insight.slug}`;
    const pageTitle = insight.metaTitle || insight.title || 'Insight';
    const pageDesc = insight.metaDescription || insight.description || 'Read our latest insights.';

    const rawBanner = insight.banner || 'assets/images/xm-digitals-center.png';
    const cleanBanner = rawBanner.replace(/^\/+/, '');
    const schemaImage = cleanBanner.startsWith('http')
      ? cleanBanner
      : `https://xmdigitals.com/${cleanBanner}`;

    const ogImage = schemaImage.replace(/\.webp$/i, '.jpg');
    const publishedDate = (insight as any).date || '2026-09-25';

    const schemaData = [
      {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "@id": `${articleUrl}#article`,
        "headline": pageTitle,
        "description": pageDesc,
        "image": [schemaImage],
        "datePublished": publishedDate,
        "dateModified": publishedDate,
        "author": {
          "@type": "Organization",
          "@id": "https://xmdigitals.com/#organization",
          "name": "XM Digitals",
          "url": "https://xmdigitals.com/"
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://xmdigitals.com/#organization",
          "name": "XM Digitals",
          "logo": {
            "@type": "ImageObject",
            "url": "https://xmdigitals.com/assets/images/xm-digitals-center.png"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": articleUrl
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
            "item": "https://xmdigitals.com/insight/"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": insight.title || pageTitle,
            "item": articleUrl
          }
        ]
      }
    ];

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: articleUrl,
      type: 'article',
      schema: schemaData
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}