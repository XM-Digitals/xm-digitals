import {
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID,
  signal,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

export interface BlueprintResult {
  status: {
    code: number;
    message: string;
  };
  data: {
    architecture: {
      pattern: string;
      stack: string;
      summary: string;
    };
    securityLayer: {
      controls: string[];
      complianceNote: string;
    };
    deliveryPhases: {
      estimatedTimeline: string;
      mvp: string;
      scale: string;
    };
  } | null;
  meta?: {
    latencyMs: number;
    edgeLocation: string;
    model: string;
    cached?: boolean;
  };
}

@Component({
  selector: 'app-popup-ai-estimator',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './popup-ai-estimator.component.html',
  styleUrl: './popup-ai-estimator.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class PopupAiEstimatorComponent implements OnDestroy {
  @ViewChild('estimatorDialog', { static: true })
  dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('ideaInput')
  ideaInputRef?: ElementRef<HTMLInputElement>;

  private readonly API_URL = 'https://api.xmdigitals.com/api/v1/ai-estimator';
  private isBrowser: boolean;

  promptInput = signal('');
  isLoading = signal(false);
  errorMsg = signal<string | null>(null);
  result = signal<BlueprintResult | null>(null);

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

  async generate(): Promise<void> {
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
    this.errorMsg.set(null);
    this.result.set(null);

    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text }),
      });

      const payload: BlueprintResult = await response.json();
      if (!response.ok || payload?.status?.code !== 200 || !payload?.data) {
        throw new Error(payload?.status?.message || 'Failed to generate estimation.');
      }

      this.result.set(payload);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Unable to reach XM AI Engine.';
      this.errorMsg.set(msg);
    } finally {
      this.isLoading.set(false);
    }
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