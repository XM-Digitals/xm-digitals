import {
  afterNextRender,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  NgZone,
  OnDestroy,
  Output,
  PLATFORM_ID,
  ViewChild,
  ViewEncapsulation,
  ChangeDetectionStrategy
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-section-ai-estimator',
  imports: [],
  templateUrl: './section-ai-estimator.component.html',
  styleUrl: './section-ai-estimator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class SectionAiEstimatorComponent implements OnDestroy {
  @ViewChild('sectionStage', { static: true })
  stageRef!: ElementRef<HTMLElement>;

  @ViewChild('waveCanvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  @Output() launchEstimator = new EventEmitter<void>();

  private readonly mobileBreakpoint = 768;

  private isBrowser: boolean;
  private isDestroyed = false;
  private isInViewport = true;
  private animationId?: number;
  private resizeTimer?: ReturnType<typeof setTimeout>;
  private intersectionObserver?: IntersectionObserver;
  private unbindStageListeners?: () => void;
  private unbindWindowListeners?: () => void;

  private ctx?: CanvasRenderingContext2D | null;
  private width = 0;
  private height = 0;
  private dpr = 1;
  private time = 0;

  private pointerX = 0.5;
  private pointerY = 0.5;
  private targetPointerX = 0.5;
  private targetPointerY = 0.5;

  constructor(
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    afterNextRender(() => {
      if (!this.isBrowser || this.isDestroyed) return;
      this.bindStageListeners();
      this.bindWindowListeners();
      this.setupVisibilityObserver();

      setTimeout(() => {
        if (this.isDestroyed) return;
        this.syncCanvasState();
      }, 0);
    });
  }

  private isMobileViewport(): boolean {
    return !this.isBrowser || window.innerWidth <= this.mobileBreakpoint;
  }

  private bindStageListeners(): void {
    const stage = this.stageRef?.nativeElement;
    if (!stage) return;

    this.ngZone.runOutsideAngular(() => {
      const onPointerMove = (event: PointerEvent) => this.handlePointerMove(event);
      const onPointerLeave = () => this.handlePointerLeave();

      stage.addEventListener('pointermove', onPointerMove, { passive: true });
      stage.addEventListener('pointerleave', onPointerLeave, { passive: true });
      this.unbindStageListeners = () => {
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerleave', onPointerLeave);
      };
    });
  }

  private bindWindowListeners(): void {
    this.ngZone.runOutsideAngular(() => {
      const onResize = () => this.handleResize();
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('orientationchange', onResize, { passive: true });
      this.unbindWindowListeners = () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onResize);
      };
    });
  }

  private setupVisibilityObserver(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const target = this.stageRef?.nativeElement;
    if (!target) return;

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        this.isInViewport = entries.some((entry) => entry.isIntersecting);
        if (this.isInViewport) {
          this.syncCanvasState();
        } else {
          this.stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    this.intersectionObserver.observe(target);
  }

  private syncCanvasState(): void {
    if (!this.isBrowser || this.isDestroyed) return;

    // Mobile: matikan loop & bersihkan canvas agar scroll mulus
    if (this.isMobileViewport()) {
      this.stopLoop();
      this.clearCanvas();
      return;
    }

    if (!this.ctx) {
      this.initCanvas();
    } else {
      this.updateSize();
    }

    if (this.ctx && this.isInViewport && !this.animationId) {
      this.ngZone.runOutsideAngular(() => {
        this.draw();
      });
    }
  }

  private stopLoop(): void {
    if (this.animationId !== undefined) {
      cancelAnimationFrame(this.animationId);
      this.animationId = undefined;
    }
  }

  private clearCanvas(): void {
    if (!this.ctx || !this.canvasRef?.nativeElement) return;
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  private initCanvas(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;

    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.updateSize();
  }

  private updateSize(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas || !this.ctx) return;

    const w = canvas.parentElement?.clientWidth || window.innerWidth;
    const h = canvas.parentElement?.clientHeight || 380;

    if (w > 0 && h > 0) {
      this.width = w;
      this.height = h;
      canvas.width = Math.floor(w * this.dpr);
      canvas.height = Math.floor(h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
  }

  private handlePointerMove(event: PointerEvent): void {
    if (!this.isBrowser || this.isMobileViewport()) return;
    const rect = this.stageRef?.nativeElement?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      this.targetPointerX = (event.clientX - rect.left) / rect.width;
      this.targetPointerY = (event.clientY - rect.top) / rect.height;
    }
  }

  private handlePointerLeave(): void {
    this.targetPointerX = 0.5;
    this.targetPointerY = 0.5;
  }

  private handleResize(): void {
    if (!this.isBrowser || this.isDestroyed) return;
    this.syncCanvasState();

    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      if (!this.isDestroyed) {
        this.syncCanvasState();
      }
    }, 150);
  }

  private draw = (): void => {
    if (this.isDestroyed || !this.ctx || this.isMobileViewport() || !this.isInViewport) {
      this.animationId = undefined;
      return;
    }

    this.animationId = requestAnimationFrame(this.draw);

    const canvas = this.canvasRef?.nativeElement;
    const currentW = canvas?.parentElement?.clientWidth || 0;
    const currentH = canvas?.parentElement?.clientHeight || 0;
    if (currentW > 0 && currentH > 0 && (currentW !== this.width || currentH !== this.height)) {
      this.updateSize();
    }

    const ctx = this.ctx;
    const width = this.width;
    const height = this.height;
    if (width === 0 || height === 0) return;

    ctx.clearRect(0, 0, width, height);

    this.pointerX += (this.targetPointerX - this.pointerX) * 0.045;
    this.pointerY += (this.targetPointerY - this.pointerY) * 0.045;

    const centerX = width * (0.5 + (this.pointerX - 0.5) * 0.12);
    const centerY = height * (0.52 + (this.pointerY - 0.5) * 0.12);

    const glow = ctx.createRadialGradient(
      centerX,
      centerY,
      10,
      centerX,
      centerY,
      Math.max(width, height) * 0.45
    );
    glow.addColorStop(0, 'rgba(109, 40, 217, 0.07)');
    glow.addColorStop(0.5, 'rgba(54, 69, 79, 0.04)');
    glow.addColorStop(1, 'rgba(244, 244, 245, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const strandCount = 22;
    const startX = -20;
    const endX = width + 20;
    const stepX = width < 640 ? 18 : 14;

    for (let i = 0; i < strandCount; i++) {
      const progress = i / (strandCount - 1);
      const alpha = 0.06 + Math.sin(progress * Math.PI) * 0.22;

      const grad = ctx.createLinearGradient(startX, 0, endX, height);
      grad.addColorStop(0, 'rgba(54, 69, 79, 0)');
      grad.addColorStop(0.25, `rgba(54, 69, 79, ${alpha * 0.85})`);
      grad.addColorStop(0.55, `rgba(109, 40, 217, ${alpha * 1.15})`);
      grad.addColorStop(0.8, `rgba(79, 70, 229, ${alpha * 0.9})`);
      grad.addColorStop(1, 'rgba(54, 69, 79, 0)');

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = i % 5 === 0 ? 1.4 : 0.85;

      for (let x = startX; x <= endX; x += stepX) {
        const normX = (x - startX) / (endX - startX);
        const wave1 =
          Math.sin(normX * 4.4 - this.time * 0.85 + progress * 2.6) *
          (34 + progress * 28);
        const wave2 =
          Math.cos(normX * 2.6 + this.time * 0.5 - progress * 1.8) * 20;
        const spread = (progress - 0.5) * (85 + Math.sin(normX * Math.PI) * 65);
        const y = centerY + wave1 + wave2 + spread;

        if (x === startX) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      if (i % 4 === 0) {
        const pulseNorm = (this.time * 0.16 + progress * 0.73) % 1;
        const px = startX + pulseNorm * (endX - startX);
        const wave1 =
          Math.sin(pulseNorm * 4.4 - this.time * 0.85 + progress * 2.6) *
          (34 + progress * 28);
        const wave2 =
          Math.cos(pulseNorm * 2.6 + this.time * 0.5 - progress * 1.8) * 20;
        const spread =
          (progress - 0.5) * (85 + Math.sin(pulseNorm * Math.PI) * 65);
        const py = centerY + wave1 + wave2 + spread;

        ctx.beginPath();
        ctx.fillStyle = 'rgba(212, 255, 0, 0.55)';
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = i % 8 === 0 ? '#6d28d9' : '#18181b';
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    this.time += 0.012;
  };

  ngOnDestroy(): void {
    this.isDestroyed = true;
    this.unbindStageListeners?.();
    this.unbindWindowListeners?.();
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    this.intersectionObserver?.disconnect();
    if (!this.isBrowser) return;
    this.stopLoop();
  }
}