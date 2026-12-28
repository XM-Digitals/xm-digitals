import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  Inject,
  OnDestroy,
  PLATFORM_ID,
  signal,
  ViewChild,
  ViewEncapsulation,
  ChangeDetectionStrategy
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { PostAiEstimator } from '../../../core/domain/ai-estimator.domain';
import { PostAiEstimatorUsecase } from '../../../core/usecase/post-ai-estimator.usecase';

@Component({
  selector: 'app-popup-ai-estimator',
  imports: [FormsModule, RouterModule],
  templateUrl: './popup-ai-estimator.component.html',
  styleUrl: './popup-ai-estimator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class PopupAiEstimatorComponent implements OnDestroy {
  @ViewChild('estimatorDialog', { static: true })
  dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('ideaInput')
  ideaInputRef?: ElementRef<HTMLInputElement>;

  private readonly postAiEstimator = inject(PostAiEstimatorUsecase);
  private readonly destroyRef = inject(DestroyRef);
  private isBrowser: boolean;

  promptInput = signal('');
  isLoading = signal(false);
  errorMsg = signal<string | null>(null);
  result = signal<PostAiEstimator | null>(null);

  readonly presets = [
    {
      label: 'Corporate Company Profile',
      prompt:
        'Modern corporate company profile website with headless CMS, dynamic service showcase, case studies, SEO optimization, and lead capture form.',
    },
    {
      label: 'Mobile App with SDUI',
      prompt:
        'Android and iOS mobile app powered by Server-Driven UI (SDUI) for dynamic home layouts, push notifications, user authentication, and real-time API integration.',
    },
    {
      label: 'Web E-Commerce + AI',
      prompt:
        'Custom web e-commerce platform with AI product recommendations, smart search assistant, payment gateway integration, inventory management, and analytics dashboard.',
    },
  ];

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  open(): void {
    this.resetState();
    const dialog = this.dialogRef?.nativeElement;
    if (dialog && !dialog.open) {
      if (this.isBrowser) {
        document.body.style.overflow = 'hidden';
      }
      dialog.showModal();
    }
  }

  close(): void {
    this.resetState();
    const dialog = this.dialogRef?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }

  onDialogClose(): void {
    this.resetState();
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }

  selectPreset(presetPrompt: string): void {
    this.promptInput.set(presetPrompt);
    this.generate();
  }

  clearInput(): void {
    this.promptInput.set('');
    this.errorMsg.set(null);
    this.ideaInputRef?.nativeElement.focus();
  }

  private resetState(): void {
    this.promptInput.set('');
    this.result.set(null);
    this.errorMsg.set(null);
    this.isLoading.set(false);
  }

  generate(): void {
    if (this.isLoading()) return;

    this.result.set(null);
    this.errorMsg.set(null);

    const text = this.promptInput().trim();
    if (text.length < 15) {
      this.errorMsg.set('Please enter at least 15 characters describing your project idea.');
      return;
    }

    if (this.isInvalidInput(text)) {
      this.errorMsg.set('Please enter a clear software, web, mobile app, or AI project description.');
      return;
    }

    this.isLoading.set(true);

    this.postAiEstimator.execute({ prompt: text }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res);
        this.isLoading.set(false);
      },
      error: (err: unknown) => {
        const msg = err instanceof Error ? err.message : 'Unable to reach XM AI Engine.';
        this.errorMsg.set(msg);
        this.isLoading.set(false);
      },
    });
  }

  private isInvalidInput(text: string): boolean {
    if (/(.)\1{4,}/i.test(text)) return true;
    const words = text.split(/\s+/).filter((w) => w.length >= 2);
    if (words.length < 2) return true;
    const vowels = text.match(/[aiueo]/gi) || [];
    if (vowels.length < 4) return true;
    const uniqueChars = new Set(text.toLowerCase().replace(/\s+/g, ''));
    return uniqueChars.size < 6;
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }
}