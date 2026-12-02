import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { of, throwError } from 'rxjs';
import { PopupAiEstimatorComponent } from './popup-ai-estimator.component';
import { GetAiEstimatorUsecase } from './get-ai-estimator.usecase';

describe('PopupAiEstimatorComponent (TDD)', () => {
  let component: PopupAiEstimatorComponent;
  let fixture: ComponentFixture<PopupAiEstimatorComponent>;
  let dialogEl: HTMLDialogElement;

  const usecaseMock = {
    execute: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    document.body.style.overflow = '';

    await TestBed.configureTestingModule({
      imports: [PopupAiEstimatorComponent],
      providers: [
        { provide: PLATFORM_ID, useValue: 'browser' },
        { provide: GetAiEstimatorUsecase, useValue: usecaseMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PopupAiEstimatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    dialogEl = component.dialogRef.nativeElement;
    dialogEl.showModal = jest.fn(() => {
      dialogEl.setAttribute('open', '');
      Object.defineProperty(dialogEl, 'open', {
        configurable: true,
        get: () => true,
      });
    });
    dialogEl.close = jest.fn(() => {
      dialogEl.removeAttribute('open');
      Object.defineProperty(dialogEl, 'open', {
        configurable: true,
        get: () => false,
      });
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    document.body.style.overflow = '';
  });

  it('should open modal, lock body scroll, and reset state', () => {
    component.errorMsg.set('stale error');
    component.open();

    expect(dialogEl.showModal).toHaveBeenCalledTimes(1);
    expect(document.body.style.overflow).toBe('hidden');
    expect(component.errorMsg()).toBeNull();
  });

  it('should not execute usecase when prompt is shorter than 15 chars', () => {
    component.promptInput.set('too short');
    component.generate();

    expect(usecaseMock.execute).not.toHaveBeenCalled();
    expect(component.errorMsg()).toBe(
      'Please enter at least 15 characters describing your project idea.'
    );
  });

  it('should call usecase.execute and update result signal on success', () => {
    const mockResponse = {
      status: { code: 200, message: 'OK' },
      data: {
        architecture: {
          pattern: 'Modular Web + Edge API',
          stack: 'Angular + Cloudflare Workers',
          summary: 'Scalable setup',
        },
        securityLayer: {
          controls: ['Input validation'],
          complianceNote: 'Data protection ready',
        },
        deliveryPhases: {
          estimatedTimeline: '4 Weeks',
          mvp: 'Core flow',
          scale: 'Full rollout',
        },
      },
      meta: {
        latencyMs: 420,
        edgeLocation: 'CGK',
        model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
        cached: false,
      },
    };

    usecaseMock.execute.mockReturnValue(of(mockResponse));
    component.promptInput.set('Build web platform with dashboard and reporting');

    component.generate();

    expect(usecaseMock.execute).toHaveBeenCalledWith({
      prompt: 'Build web platform with dashboard and reporting',
    });
    expect(component.result()).toEqual(mockDomainData);
    expect(component.isLoading()).toBe(false);
  });

  it('should set errorMsg and stop loading when usecase errors', () => {
    usecaseMock.execute.mockReturnValue(
      throwError(() => new Error('Engine error'))
    );
    component.promptInput.set('Build mobile app with realtime notification');

    component.generate();

    expect(component.result()).toBeNull();
    expect(component.errorMsg()).toBe('Engine error');
    expect(component.isLoading()).toBe(false);
  });

  it('should block duplicate calls to generate while already loading', () => {
    component.isLoading.set(true);
    component.promptInput.set('Build a web platform with dashboard and reporting');

    component.generate();

    expect(usecaseMock.execute).not.toHaveBeenCalled();
  });

  it('should set preset prompt and trigger generate when selectPreset is called', () => {
    const presetPrompt = component.presets[0].prompt;
    useCaseMock.execute.mockReturnValue(
      of({
        status: { code: 200, message: 'OK' },
        data: {
          architecture: {
            pattern: 'Jamstack',
            stack: 'Angular',
            summary: 'Fast corporate site',
          },
          securityLayer: {
            controls: ['HTTPS'],
            complianceNote: 'Standard security',
          },
          deliveryPhases: {
            estimatedTimeline: '3-4 Weeks',
            mvp: 'Company profile & CMS',
            scale: 'SEO & analytics',
          },
        },
      })
    );

    component.selectPreset(presetPrompt);

    expect(component.promptInput()).toBe(presetPrompt);
    expect(usecaseMock.execute).toHaveBeenCalledTimes(1);
    expect(usecaseMock.execute).toHaveBeenCalledWith({ prompt: presetPrompt });
  });

  it('should clear input, reset errorMsg, and focus input element on clearInput', () => {
    component.promptInput.set('Draft project description');
    component.errorMsg.set('Some error message');
    const focusSpy = jest.spyOn(
      component.ideaInputRef!.nativeElement,
      'focus'
    );

    component.clearInput();

    expect(component.promptInput()).toBe('');
    expect(component.errorMsg()).toBeNull();
    expect(focusSpy).toHaveBeenCalledTimes(1);
  });

  it('should close dialog and unlock body scroll on close, onDialogClose, and destroy', () => {
    component.open();
    component.close();
    expect(dialogEl.close).toHaveBeenCalledTimes(1);
    expect(document.body.style.overflow).toBe('');

    component.open();
    component.onDialogClose();
    expect(document.body.style.overflow).toBe('');

    component.open();
    fixture.destroy();
    expect(document.body.style.overflow).toBe('');
  });
});