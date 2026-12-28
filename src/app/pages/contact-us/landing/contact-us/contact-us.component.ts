import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, SITE_ORGANIZATION_ID, toPageUrl } from '../../../../shared/services/seo-schema';

@Component({
  selector: 'app-contact-us',
  imports: [RouterLink],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class ContactUsComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    const pagePath = '/contact-us/';
    const pageTitle = formatSeoTitle('Contact Us');
    const pageDesc = 'Get in touch with XM Digitals in Jakarta for inquiries, consultations, and end-to-end digital solutions across web, mobile, growth, and AI.';

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      type: 'ContactPage',
      includeLocalBusiness: true,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: pagePath },
      ],
      pageOverrides: {
        mainEntity: { '@id': SITE_ORGANIZATION_ID },
      },
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      url: toPageUrl(pagePath),
      schema: schemaData
    });
  }
}