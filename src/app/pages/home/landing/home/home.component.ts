import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { Subject, switchMap, takeUntil } from 'rxjs';

import { HeroDarkParalaxComponent } from '../../components/hero-dark-paralax/hero-dark-paralax.component';
import { SectionServiceComponent } from '../../components/section-service/section-service.component';
import { SectionUsecaseComponent } from '../../components/section-usecase/section-usecase.component';
import { SectionWhyusComponent } from '../../components/section-whyus/section-whyus.component';
import { SectionAiEstimatorComponent } from '../../../../shared/components/section-ai-estimator/section-ai-estimator.component';
import { PopupAiEstimatorComponent } from '../../../../shared/components/popup-ai-estimator/popup-ai-estimator.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { buildPageSchema, formatSeoTitle, toPageUrl } from '../../../../shared/services/seo-schema';
import { GetService } from '../../../../core/domain/service.domain';
import { GetInsight } from '../../../../core/domain/insight.domain';
import { GetWhyUs } from '../../../../core/domain/why-us.domain';
import { GetListInsightUsecase } from '../../../../core/usecase/get-list-insight.usecase';
import { GetInsightDetailUsecase } from '../../../../core/usecase/get-insight-detail.usecase';
import { MOCK_SERVICE } from '../../../../data/mock/service.mock';
import { MOCK_WHYUS } from '../../../../data/mock/why-us.mock';

@Component({
  selector: 'app-home',
  imports: [
    HeroDarkParalaxComponent,
    SectionServiceComponent,
    SectionUsecaseComponent,
    SectionWhyusComponent,
    SectionAiEstimatorComponent,
    PopupAiEstimatorComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('aiPopup') aiPopup?: PopupAiEstimatorComponent;

  getService?: GetService;
  getInsight?: GetInsight;
  getWhyUs?: GetWhyUs;

  private destroy$ = new Subject<void>();

  constructor(
    private seo: SeoService,
    private getListInsightUsecase: GetListInsightUsecase,
    private getInsightDetailUsecase: GetInsightDetailUsecase,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const pageTitle = formatSeoTitle('End-to-End Digital Solutions, Enhanced with AI');
    const pageDesc = 'XM Digitals helps businesses grow with end-to-end digital solutions — from creative, web & app development, digital growth, to optional AI-powered automation.';
    const schemaData = buildPageSchema({
      path: '/',
      name: pageTitle,
      description: pageDesc,
      includeLocalBusiness: true,
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      url: toPageUrl('/'),
      schema: schemaData
    });

    this.getService = MOCK_SERVICE;
    this.getWhyUs = MOCK_WHYUS;
    this.loadLatestInsightDetail();
  }

  private loadLatestInsightDetail(): void {
    this.getListInsightUsecase.execute().pipe(switchMap((listRes) => {
      const latestSlug = listRes?.data?.[0]?.slug;
      if (!latestSlug) {
        throw new Error('Latest insight slug not found.');
      }
      return this.getInsightDetailUsecase.execute({ slug: latestSlug });
    }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (detailRes) => {
        this.getInsight = detailRes;
        this.cdr.markForCheck();
      },
      error: () => {
        this.getInsight = undefined;
        this.cdr.markForCheck();
      }
    });
  }

  openEstimator(): void {
    this.aiPopup?.open();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}