import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, toPageUrl } from '../../../../shared/services/seo-schema';

@Component({
  selector: 'app-error-404',
  imports: [RouterLink],
  templateUrl: './error-404.component.html',
  styleUrl: './error-404.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class Error404Component implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    const pagePath = '/error-404/';
    const pageTitle = formatSeoTitle('Page Not Found');
    const pageDesc =
      'The page you requested could not be found. Explore XM Digitals services and insights or return to the homepage.';
    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      url: toPageUrl(pagePath),
      robots: 'noindex, follow',
      canonical: false,
      schema: schemaData
    });
  }
}
