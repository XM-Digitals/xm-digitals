import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  ViewEncapsulation,
  ChangeDetectionStrategy
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { SitemapGroup, SitemapItem } from '../../../../core/domain/sitemap.domain';
import { GetSitemapUseCase } from '../../../../core/usecase/get-sitemap.usecase';
import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, toPageUrl } from '../../../../shared/services/seo-schema';

@Component({
  selector: 'app-sitemap',
  imports: [RouterLink],
  templateUrl: './sitemap.component.html',
  styleUrl: './sitemap.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class SitemapComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly getSitemapUseCase = inject(GetSitemapUseCase);
  private readonly destroyRef = inject(DestroyRef);

  sitemapGroups = signal<SitemapGroup[]>([]);
  totalLinks = signal(0);
  isLoading = signal(true);

  readonly itemStep = 4;
  visibleCounts = signal<Record<string, number>>({});

  ngOnInit(): void {
    this.initSeo();
    this.loadSitemap();
  }

  getVisibleCount(category: string): number {
    return this.visibleCounts()[category] ?? this.itemStep;
  }

  getVisibleItems(group: SitemapGroup): SitemapItem[] {
    return group.items.slice(0, this.getVisibleCount(group.category));
  }

  hasMoreItems(group: SitemapGroup): boolean {
    return this.getVisibleCount(group.category) < group.items.length;
  }

  getRemainingCount(group: SitemapGroup): number {
    return Math.max(0, group.items.length - this.getVisibleCount(group.category));
  }

  loadMore(category: string): void {
    this.visibleCounts.update((counts) => ({
      ...counts,
      [category]: (counts[category] ?? this.itemStep) + this.itemStep,
    }));
  }

  private initSeo(): void {
    const pagePath = '/sitemap/';
    const pageTitle = formatSeoTitle('Sitemap');
    const pageDesc =
      'Complete HTML sitemap of XM Digitals — browse all pages, digital services, and technical insights for easy navigation.';

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Sitemap', path: pagePath },
      ],
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      url: toPageUrl(pagePath),
      schema: schemaData,
    });
  }

  loadSitemap(): void {
    this.isLoading.set(true);

    this.getSitemapUseCase.execute().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (groups) => {
        const total = groups.reduce((acc, g) => acc + g.items.length, 0);
        this.sitemapGroups.set(groups);
        this.totalLinks.set(total);
        this.isLoading.set(false);
      },
      error: () => {
        this.sitemapGroups.set([]);
        this.totalLinks.set(0);
        this.isLoading.set(false);
      },
    });
  }
}