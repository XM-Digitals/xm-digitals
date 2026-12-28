import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { HeroComponent } from '../../components/hero/hero.component';
import { SeoService } from '../../../../shared/services/seo.service';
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

    const serviceUrl = `https://xmdigitals.com/services/${service.slug}`;
    const pageTitle = service.metaTitle || 'XM Digitals Services';
    const pageDesc = service.metaDescription || 'End-to-end digital solutions by XM Digitals.';

    const rawBanner = service.banner || 'xm-digitals-center.png';
    const pageImage = rawBanner.startsWith('http')
      ? rawBanner
      : `https://xmdigitals.com/assets/images/${rawBanner.replace(/^\/?(assets\/images\/)?/, '')}`;

    const schemaData = [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        "name": pageTitle,
        "url": serviceUrl,
        "image": pageImage,
        "serviceType": service.title || service.metaTitle || "Technology & Software Development",
        "description": pageDesc,
        "provider": {
          "@type": "Organization",
          "@id": "https://xmdigitals.com/#organization",
          "name": "XM Digitals",
          "url": "https://xmdigitals.com/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://xmdigitals.com/assets/images/xm-digitals-center.png"
          }
        },
        "areaServed": {
          "@type": "Country",
          "name": "Indonesia"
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
            "name": service.title || pageTitle,
            "item": serviceUrl
          }
        ]
      }
    ];

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: pageImage,
      url: serviceUrl,
      schema: schemaData
    });
  }
}