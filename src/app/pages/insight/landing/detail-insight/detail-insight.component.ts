import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { HeroComponent } from '../../components/hero/hero.component';
import { ShareButtonsComponent } from '../../../../shared/components/share-buttons/share-buttons.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { articleNode, buildPageSchema, formatSeoTitle, toImageUrl, toOgImageUrl, toPageUrl } from '../../../../shared/services/seo-schema';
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
    private getInsightDetailUsecase: GetInsightDetailUsecase,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const slug = params.get('slug')?.trim();

      if (!slug) {
        this.setErrorState('The requested insight could not be found.', 'Insight Not Found');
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
        const detailItem = Array.isArray(response?.data)
          ? response.data[0]
          : undefined;

        if (!detailItem) {
          this.setErrorState('The requested insight could not be found.', 'Insight Not Found');
          return;
        }

        this.applyInsight(detailItem);
      },
      error: () => {
        this.setErrorState(
          'Unable to load this insight right now. Please try again later.',
          'Insight Unavailable'
        );
      }
    });
  }

  private applyInsight(insight: Insight): void {
    this.isLoading = false;
    this.errorMessage = '';
    this.insight = insight;
    this.seoUpdate(insight);
    this.cdr.markForCheck();
  }

  /**
   * Jangan redirect ke homepage saat detail gagal dimuat. Redirect dari route
   * yang sedang di-prerender akan menghasilkan halaman "Redirecting to /" dan
   * merusak SEO. Tampilkan state error dengan noindex pada URL aslinya.
   */
  private setErrorState(message: string, title: string): void {
    this.isLoading = false;
    this.insight = undefined;
    this.errorMessage = message;
    this.seo.update({
      title: formatSeoTitle(title),
      description: message,
      robots: 'noindex, follow',
      canonical: false,
    });
    this.cdr.markForCheck();
  }

  private seoUpdate(insight: Insight): void {
    if (!insight) return;

    const articlePath = `/insight/${insight.slug}/`;
    const pageTitle = formatSeoTitle(insight.metaTitle || insight.title || 'Insight');
    const pageDesc = insight.metaDescription || insight.description || 'Read our latest insights.';
    const schemaImage = toImageUrl(insight.banner);
    const ogImage = toOgImageUrl(schemaImage);
    const publishedDate = insight.date || '2026-09-25';

    const schemaData = buildPageSchema({
      path: articlePath,
      name: pageTitle,
      description: pageDesc,
      image: schemaImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Insights', path: '/insight/' },
        { name: insight.title || pageTitle, path: articlePath },
      ],
      extraNodes: [
        articleNode({
          path: articlePath,
          headline: insight.title || pageTitle,
          description: pageDesc,
          image: schemaImage,
          datePublished: publishedDate,
        }),
      ],
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: toPageUrl(articlePath),
      type: 'article',
      schema: schemaData
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
