import { AfterViewInit, ChangeDetectorRef, Component, DestroyRef, ElementRef, inject, OnDestroy, OnInit, ViewChild, ViewEncapsulation, Inject, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class HeaderComponent implements AfterViewInit, OnInit, OnDestroy {
  @ViewChild('typingEl') typingEl!: ElementRef<HTMLSpanElement>;

  private isBrowser: boolean;
  private readonly destroyRef = inject(DestroyRef);
  private typingTl?: gsap.core.Timeline;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) platformId: Object,
    private cdr: ChangeDetectorRef
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    this.updateFromRouter();

    if (this.isBrowser) {
      gsap.registerPlugin(TextPlugin);
      
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe(() => {
        this.updateFromRouter();
      });
    }
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.startTypingAnimation();
    }
  }

  startTypingAnimation() {
    const el = this.typingEl.nativeElement;
    this.typingTl?.kill();
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 10 });
    this.typingTl = tl;

    tl.to(el, {
      duration: 3,
      text: 'Creative.\nTech. AI.',
      ease: 'none'
    });
  }

  ngOnDestroy(): void {
    this.typingTl?.kill();
  }

  updateFromRouter(): void {
    const cleanPath = this.router.url.split('?')[0].split('#')[0];
    this.currentUrl = cleanPath;
    this.isHome = (cleanPath === '/' || cleanPath === '');
    this.cdr.markForCheck();
  }
  
  isHome = false;
  currentUrl = '';
}
