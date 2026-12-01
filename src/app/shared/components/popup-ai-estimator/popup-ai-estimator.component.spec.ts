import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupAiEstimatorComponent } from './popup-ai-estimator.component';

describe('PopupAiEstimatorComponent', () => {
  let component: PopupAiEstimatorComponent;
  let fixture: ComponentFixture<PopupAiEstimatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopupAiEstimatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopupAiEstimatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
