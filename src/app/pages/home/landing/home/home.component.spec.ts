import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { HomeComponent } from './home.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { GetListInsightUsecase } from '../../../../core/usecase/get-list-insight.usecase';
import { GetInsightDetailUsecase } from '../../../../core/usecase/get-insight-detail.usecase';
import { GetInsight, GetListInsight } from '../../../../core/domain/insight.domain';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let mockListUsecase: jasmine.SpyObj<GetListInsightUsecase>;
  let mockDetailUsecase: jasmine.SpyObj<GetInsightDetailUsecase>;
  let mockSeoService: jasmine.SpyObj<SeoService>;

  const latestSlug = 'atomic-architecture-in-angular-for-scalable-enterprise-applications';

  const mockListRes: GetListInsight = {
    status: { code: 0, message: 'SUCCESS' },
    data: [
      {
        banner: 'insight/atomic-architecture-angular.webp',
        slug: latestSlug,
        title: 'Atomic Architecture in Angular for Scalable Enterprise Applications',
        date: '2026-12-03',
        category: 'Technology',
        slugCategory: 'technology',
      },
    ],
  };

  const mockDetailRes: GetInsight = {
    status: { code: 0, message: 'SUCCESS' },
    data: [
      {
        banner: 'insight/atomic-architecture-angular.webp',
        slug: latestSlug,
        title: 'Atomic Architecture in Angular for Scalable Enterprise Applications',
        date: '2026-12-03',
        category: 'Technology',
        slugCategory: 'technology',
        description: 'Atomic design in Angular.',
        outcomeTitle: 'What is Atomic Architecture in Angular?',
        outcomeDescription: 'Separates presentational UI from pages.',
        metaTitle: 'Atomic Architecture in Angular | XM Digitals',
        metaDescription: 'Learn Atomic Architecture in Angular.',
      },
    ],
  };

  beforeEach(async () => {
    mockListUsecase = jasmine.createSpyObj('GetListInsightUsecase', ['execute']);
    mockDetailUsecase = jasmine.createSpyObj('GetInsightDetailUsecase', ['execute']);
    mockSeoService = jasmine.createSpyObj('SeoService', ['update']);

    mockListUsecase.execute.and.returnValue(of(mockListRes));
    mockDetailUsecase.execute.and.returnValue(of(mockDetailRes));

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        { provide: GetListInsightUsecase, useValue: mockListUsecase },
        { provide: GetInsightDetailUsecase, useValue: mockDetailUsecase },
        { provide: SeoService, useValue: mockSeoService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load latest insight detail via usecases for section-usecase', () => {
    expect(mockListUsecase.execute).toHaveBeenCalledTimes(1);
    expect(mockDetailUsecase.execute).toHaveBeenCalledWith({ slug: latestSlug });
    expect(component.getInsight?.data[0].slug).toBe(latestSlug);
  });
});