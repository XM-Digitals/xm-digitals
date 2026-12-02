import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';

import { HeroDarkParalaxComponent } from '../../components/hero-dark-paralax/hero-dark-paralax.component';
import { SectionServiceComponent } from '../../components/section-service/section-service.component';
import { SectionUsecaseComponent } from '../../components/section-usecase/section-usecase.component';
import { SectionWhyusComponent } from '../../components/section-whyus/section-whyus.component';
import { SectionAiEstimatorComponent } from '../../../../shared/components/section-ai-estimator/section-ai-estimator.component';
import { PopupAiEstimatorComponent } from '../../../../shared/components/popup-ai-estimator/popup-ai-estimator.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { GetService } from '../../../../core/domain/service.domain';
import { GetInsight } from '../../../../core/domain/insight.domain';
import { GetWhyUs } from '../../../../core/domain/why-us.domain';
import { MOCK_SERVICE } from '../../../../data/mock/service.mock';
import { MOCK_INSIGHT } from '../../../../data/mock/insight.mock';
import { MOCK_WHYUS } from '../../../../data/mock/why-us.mock';

@Component({
  selector: 'app-home',
  imports: [HeroDarkParalaxComponent, SectionServiceComponent, SectionUsecaseComponent, SectionWhyusComponent, SectionAiEstimatorComponent, PopupAiEstimatorComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit {
  @ViewChild('aiPopup') aiPopup?: PopupAiEstimatorComponent;
  
  getService?: GetService;
  getInsight?: GetInsight;
  getWhyUs?: GetWhyUs;

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://xmdigitals.com/#organization",
          "name": "XM Digitals",
          "url": "https://xmdigitals.com/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://xmdigitals.com/assets/images/xm-digitals-center.png"
          },
          "description": "End-to-end digital solutions to help businesses build their online presence, operate efficiently, and grow sustainably.",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Jakarta",
            "addressCountry": "ID"
          },
          "sameAs": [
            "https://twitter.com/xmdigitals-indonesia",
            "https://linkedin.com/company/xmdigitals-indonesia",
            "https://instagram.com/xmdigitals-indonesia"
          ]
        },
        {
          "@type": "LocalBusiness",
          "@id": "https://xmdigitals.com/#localbusiness",
          "name": "XM Digitals",
          "url": "https://xmdigitals.com/",
          "image": "https://xmdigitals.com/assets/images/xm-digitals-center.png",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Jakarta",
            "addressCountry": "ID"
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://xmdigitals.com/#website",
          "url": "https://xmdigitals.com/",
          "name": "XM Digitals",
          "publisher": {
            "@id": "https://xmdigitals.com/#organization"
          }
        }
      ]
    };

    this.seo.update({
      title: 'End-to-End Digital Solutions, Enhanced with AI',
      description: 'XM Digitals helps businesses grow with end-to-end digital solutions — from creative, web & app development, digital growth, to optional AI-powered automation.',
      url: 'https://xmdigitals.com/',
      schema: schemaData
    });

    this.getService = MOCK_SERVICE;
    this.getInsight = MOCK_INSIGHT;
    this.getWhyUs = MOCK_WHYUS;
  }

  openEstimator(): void {
    this.aiPopup?.open();
  }
}