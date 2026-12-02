import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { InsightComponent } from './insight.component';
import { SeoService } from '../../../../shared/services/seo.service';
import { GetListInsightUsecase } from '../../../../core/usecase/get-list-insight.usecase';
import { GetListInsight } from '../../../../core/domain/insight.domain';

describe('InsightComponent', () => {
  let component: InsightComponent;
  let fixture: ComponentFixture<InsightComponent>;
  let mockUsecase: jasmine.SpyObj<GetListInsightUsecase>;
  let mockSeoService: jasmine.SpyObj<SeoService>;

  const mockResponse: GetListInsight = {
    status: { code: 0, message: 'SUCCESS' },
    data: [
      {
        banner: 'insight/atomic-architecture-angular.webp',
        slug: 'atomic-architecture-in-angular-for-scalable-enterprise-applications',
        title: 'Atomic Architecture in Angular for Scalable Enterprise Applications',
        date: '2026-12-03',
        category: 'Technology',
        slugCategory: 'technology',
      },
    ],
  };

  beforeEach(async () => {
    mockUsecase = jasmine.createSpyObj('GetListInsightUsecase', ['execute']);
    mockSeoService = jasmine.createSpyObj('SeoService', ['update']);

    mockUsecase.execute.and.returnValue(of(mockResponse));

    await TestBed.configureTestingModule({
      imports: [InsightComponent],
      providers: [
        provideRouter([]),
        { provide: GetListInsightUsecase, useValue: mockUsecase },
        { provide: SeoService, useValue: mockSeoService },
        { provide: PLATFORM_ID, useValue: 'browser' },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(InsightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load insights via GetListInsightUsecase and update SEO schema', () => {
    expect(mockUsecase.execute).toHaveBeenCalledTimes(1);
    expect(component.listInsights.length).toBe(1);
    expect(component.listInsights[0].slug).toBe(
      'atomic-architecture-in-angular-for-scalable-enterprise-applications'
    );
    expect(mockSeoService.update).toHaveBeenCalledTimes(2);
  });

  it('should set errorMessage when GetListInsightUsecase fails', () => {
    mockUsecase.execute.and.returnValue(
      throwError(() => new Error('Network error'))
    );

    component.ngOnInit();

    expect(component.errorMessage).toBe('Network error');
    expect(component.isLoading).toBeFalse();
  });
});