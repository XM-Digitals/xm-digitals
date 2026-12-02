import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { SitemapComponent } from './sitemap.component';
import { GetSitemapUseCase } from '../../../../core/usecase/get-sitemap.usecase';
import { SeoService } from '../../../../shared/services/seo.service';
import { SitemapGroup } from '../../../../core/domain/sitemap.domain';

describe('SitemapComponent (TDD)', () => {
  let component: SitemapComponent;
  let fixture: ComponentFixture<SitemapComponent>;

  const useCaseMock = {
    execute: jest.fn(),
  };

  const seoMock = {
    update: jest.fn(),
  };

  const mockGroups: SitemapGroup[] = [
    {
      category: 'Services',
      items: Array.from({ length: 15 }, (_, idx) => ({
        title: `Service ${idx + 1}`,
        url: `/services/item-${idx + 1}`,
      })),
    } as SitemapGroup,
    {
      category: 'Insights',
      items: [
        { title: 'Insight 1', url: '/insights/one' },
        { title: 'Insight 2', url: '/insights/two' },
      ],
    } as SitemapGroup,
  ];

  beforeEach(async () => {
    jest.clearAllMocks();
    useCaseMock.execute.mockReturnValue(
      of({
        status: { code: 200, message: 'OK' },
        data: mockGroups,
      })
    );

    await TestBed.configureTestingModule({
      imports: [SitemapComponent],
      providers: [
        provideRouter([]),
        { provide: GetSitemapUseCase, useValue: useCaseMock },
        { provide: SeoService, useValue: seoMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SitemapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should initialize SEO, load sitemap groups, calculate totalLinks, and finish loading', () => {
    expect(seoMock.update).toHaveBeenCalledTimes(1);
    expect(useCaseMock.execute).toHaveBeenCalledTimes(1);
    expect(component.sitemapGroups()).toEqual(mockGroups);
    expect(component.totalLinks()).toBe(17);
    expect(component.isLoading()).toBe(false);
  });

  it('should paginate items per category and increment visible count on loadMore', () => {
    const servicesGroup = component.sitemapGroups()[0];

    expect(component.getVisibleCount('Services')).toBe(10);
    expect(component.getVisibleItems(servicesGroup)).toHaveLength(10);
    expect(component.hasMoreItems(servicesGroup)).toBe(true);
    expect(component.getRemainingCount(servicesGroup)).toBe(5);

    component.loadMore('Services');

    expect(component.getVisibleCount('Services')).toBe(20);
    expect(component.getVisibleItems(servicesGroup)).toHaveLength(15);
    expect(component.hasMoreItems(servicesGroup)).toBe(false);
    expect(component.getRemainingCount(servicesGroup)).toBe(0);
  });

  it('should stop loading gracefully when usecase returns an error', () => {
    fixture = TestBed.createComponent(SitemapComponent);
    component = fixture.componentInstance;
    useCaseMock.execute.mockReturnValueOnce(
      throwError(() => new Error('Network error'))
    );

    fixture.detectChanges();

    expect(component.sitemapGroups()).toEqual([]);
    expect(component.totalLinks()).toBe(0);
    expect(component.isLoading()).toBe(false);
  });
});