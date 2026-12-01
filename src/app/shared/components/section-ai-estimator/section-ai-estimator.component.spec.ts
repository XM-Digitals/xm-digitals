import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionAiEstimatorComponent } from './section-ai-estimator.component';

describe('SectionAiEstimatorComponent', () => {
  let component: SectionAiEstimatorComponent;
  let fixture: ComponentFixture<SectionAiEstimatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionAiEstimatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionAiEstimatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
