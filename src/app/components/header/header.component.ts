import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild, ViewEncapsulation, Inject, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class HeaderComponent implements AfterViewInit, OnInit {
  @ViewChild('typingEl') typingEl!: ElementRef<HTMLSpanElement>;

  private isBrowser: boolean;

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
        filter(event => event instanceof NavigationEnd)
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
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 10 });

    tl.to(el, {
      duration: 3,
      text: 'Creative.\nTech. AI.',
      ease: 'none'
    });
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
