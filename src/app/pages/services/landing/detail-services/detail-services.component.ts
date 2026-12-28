import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { HeroDetailComponent } from '../../components/hero-detail/hero-detail.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, serviceNode, toImageUrl, toOgImageUrl, toPageUrl } from '../../../../shared/services/seo-schema';
import { MOCK_DETAIL_SERVICE } from '../../../../data/mock/service.mock';
import { DetailService } from '../../../../core/domain/service.domain';

@Component({
  selector: 'app-detail-services',
  imports: [RouterLink, HeroDetailComponent],
  templateUrl: './detail-services.component.html',
  styleUrl: './detail-services.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class DetailServicesComponent implements OnInit {
  detailService?: DetailService;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private seo: SeoService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const detailSlug = params.get('detailSlug');

      this.detailService = MOCK_DETAIL_SERVICE.data.find(
        (detailService: DetailService) => detailService.detailSlug === detailSlug
      );
      this.cdr.markForCheck();

      if (!this.detailService) {
        this.router.navigate(['/']);
        return;
      }

      this.seoUpdate(this.detailService);
    });
  }

  private seoUpdate(detailService: DetailService): void {
    if (!detailService) return;

    const parentServicePath = `/services/${detailService.slug}/`;
    const pagePath = `${parentServicePath}${detailService.detailSlug}/`;
    const pageTitle = formatSeoTitle(detailService.metaTitle || 'Service Detail');
    const pageDesc = detailService.metaDescription || 'Default description for XM Digitals services.';
    const pageImage = toImageUrl(detailService.banner);
    const ogImage = toOgImageUrl(pageImage);

    const parentLabel = detailService.slug
      .split('-')
      .map(word => word.toUpperCase() === 'XM' ? 'XM' : word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      image: pageImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: parentLabel, path: parentServicePath },
        { name: pageTitle, path: pagePath },
      ],
      extraNodes: [
        serviceNode({
          path: pagePath,
          name: pageTitle,
          description: pageDesc,
          serviceType: detailService.title || pageTitle,
          image: pageImage,
        }),
      ],
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: toPageUrl(pagePath),
      type: 'website',
      schema: schemaData
    });
  }
}