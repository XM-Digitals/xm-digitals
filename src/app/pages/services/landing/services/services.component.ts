import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { HeroComponent } from '../../components/hero/hero.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, serviceNode, toImageUrl, toOgImageUrl, toPageUrl } from '../../../../shared/services/seo-schema';
import { MOCK_SERVICE } from '../../../../data/mock/service.mock';
import { Service } from '../../../../core/domain/service.domain';

@Component({
  selector: 'app-services',
  imports: [HeroComponent, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class ServicesComponent implements OnInit {
  service?: Service;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private seo: SeoService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const slug = params.get('slug');

      this.service = MOCK_SERVICE.data.find(
        (service: Service) => service.slug === slug
      );
      this.cdr.markForCheck();

      if (!this.service) {
        this.router.navigate(['/']);
        return;
      }

      this.seoUpdate(this.service);
    });
  }

  private seoUpdate(service: Service): void {
    if (!service) return;

    const pagePath = `/services/${service.slug}/`;
    const pageTitle = formatSeoTitle(service.metaTitle || 'XM Digitals Services');
    const pageDesc = service.metaDescription || 'End-to-end digital solutions by XM Digitals.';
    const pageImage = toImageUrl(service.banner);
    const ogImage = toOgImageUrl(pageImage);
    const serviceLabel = service.title || pageTitle;

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      image: pageImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: serviceLabel, path: pagePath },
      ],
      extraNodes: [
        serviceNode({
          path: pagePath,
          name: pageTitle,
          description: pageDesc,
          serviceType: service.title || 'Technology & Software Development',
          image: pageImage,
        }),
      ],
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: toPageUrl(pagePath),
      schema: schemaData
    });
  }
}