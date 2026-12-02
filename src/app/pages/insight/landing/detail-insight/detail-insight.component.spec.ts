import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { provideRouter } from '@angular/router';
import { BehaviorSubject, of, throwError } from 'rxjs';

import { DetailInsightComponent } from './detail-insight.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { GetInsightDetailUsecase } from '../../../../core/usecase/get-insight-detail.usecase';
import { GetInsight } from '../../../../core/domain/insight.domain';

describe('DetailInsightComponent', () => {
  let component: DetailInsightComponent;
  let fixture: ComponentFixture<DetailInsightComponent>;
  let mockUsecase: jasmine.SpyObj<GetInsightDetailUsecase>;
  let mockSeoService: jasmine.SpyObj<SeoService>;
  let router: Router;
  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  const targetSlug = 'atomic-architecture-in-angular-for-scalable-enterprise-applications';

  const mockDetailResponse: GetInsight = {
    status: { code: 0, message: 'SUCCESS' },
    data: [
      {
        banner: 'insight/atomic-architecture-angular.webp',
        slug: targetSlug,
        title: 'Atomic Architecture in Angular for Scalable Enterprise Applications',
        date: '2026-12-03',
        category: 'Technology',
        slugCategory: 'technology',
        description: 'Atomic design in Angular.',
        metaTitle: 'Atomic Architecture in Angular | XM Digitals',
        metaDescription: 'Learn how to structure Angular applications using Atomic Architecture.',
        content: '<section><p>Content</p></section>',
        ctaTitle: 'Discuss Angular Architecture',
        ctaUrl: 'https://wa.me/6281806603068',
      },
    ],
  };

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({ slug: targetSlug }));
    mockUsecase = jasmine.createSpyObj('GetInsightDetailUsecase', ['execute']);
    mockSeoService = jasmine.createSpyObj('SeoService', ['update']);

    mockUsecase.execute.and.returnValue(of(mockDetailResponse));

    await TestBed.configureTestingModule({
      imports: [DetailInsightComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: paramMap$.asObservable() },
        },
        { provide: GetInsightDetailUsecase, useValue: mockUsecase },
        { provide: SeoService, useValue: mockSeoService },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    fixture = TestBed.createComponent(DetailInsightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load insight detail by slug and update SEO metadata', () => {
    expect(mockUsecase.execute).toHaveBeenCalledWith({ slug: targetSlug });
    expect(component.insight?.slug).toBe(targetSlug);
    expect(mockSeoService.update).toHaveBeenCalledTimes(1);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should navigate to / when detail is not found or usecase errors', () => {
    mockUsecase.execute.and.returnValue(throwError(() => new Error('Not found')));

    paramMap$.next(convertToParamMap({ slug: 'unknown-slug' }));

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});