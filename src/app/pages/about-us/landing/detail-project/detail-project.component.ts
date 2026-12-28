import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, toImageUrl, toOgImageUrl, toPageUrl } from '../../../../shared/services/seo-schema';
import { MOCK_PROJECTS } from '../../../../data/mock/project.mock';
import { DetailProject } from '../../../../core/domain/project.domain';
import { HeroDetailComponent } from '../../components/hero-detail/hero-detail.component';

@Component({
  selector: 'app-detail-project',
  imports: [RouterLink, HeroDetailComponent],
  templateUrl: './detail-project.component.html',
  styleUrl: './detail-project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class DetailProjectComponent implements OnInit {
  detailProject?: DetailProject;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private seo: SeoService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get('slug');

      this.detailProject = MOCK_PROJECTS.data.find((item: DetailProject) => item.slug === slug);
      this.cdr.markForCheck();

      if (!this.detailProject) {
        this.router.navigate(['/about-us']);
        return;
      }

      this.seoUpdate(this.detailProject);
    });
  }

  private seoUpdate(detailProject: DetailProject): void {
    const pagePath = `/project/${detailProject.slug}/`;
    const pageTitle = formatSeoTitle(detailProject.metaTitle || `${detailProject.company} | XM Digitals`);
    const pageDesc = detailProject.metaDescription || detailProject.challengeIntro;
    const pageImage = toImageUrl(
      detailProject.bannerDetail || detailProject.banner || 'xm-digitals-center.png'
    );
    const ogImage = toOgImageUrl(pageImage);

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      image: pageImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about-us/' },
        { name: detailProject.company, path: pagePath },
      ],
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      image: ogImage,
      url: toPageUrl(pagePath),
      type: 'website',
      schema: schemaData,
    });
  }
}