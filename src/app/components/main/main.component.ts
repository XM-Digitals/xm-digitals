import { AfterViewInit, Component, DestroyRef, NgZone, OnDestroy, ViewEncapsulation, Inject, PLATFORM_ID, inject, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // Wajib untuk cek lingkungan
import { RouterLink, Router, NavigationEnd, RouterOutlet } from "@angular/router";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';

import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

declare var $: any;

@Component({
  selector: 'app-main',
  imports: [RouterLink, RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class MainComponent implements AfterViewInit, OnDestroy {
  private isBrowser: boolean;
  private readonly destroyRef = inject(DestroyRef);
  private pluginInitTimer?: ReturnType<typeof setTimeout>;
  private navigationTimer?: ReturnType<typeof setTimeout>;
  private scrollRafId?: number;
  private unbindScrollListener?: () => void;

  constructor(
    private router: Router,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      this.bindScrollListener();
      this.initBrowserPlugins();
      
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe(() => {
        if (this.navigationTimer) clearTimeout(this.navigationTimer);
        this.navigationTimer = setTimeout(() => {
          this.initShapeMockup();
          this.initStickyHeader();
        }, 300);
      });
    }
  }

  ngOnDestroy(): void {
    this.unbindScrollListener?.();
    if (this.scrollRafId !== undefined) cancelAnimationFrame(this.scrollRafId);
    if (this.pluginInitTimer) clearTimeout(this.pluginInitTimer);
    if (this.navigationTimer) clearTimeout(this.navigationTimer);
  }

  private bindScrollListener(): void {
    this.ngZone.runOutsideAngular(() => {
      const onScroll = () => {
        if (this.scrollRafId !== undefined) return;
        this.scrollRafId = requestAnimationFrame(() => {
          this.scrollRafId = undefined;
          this.updateStickyHeader();
        });
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      this.unbindScrollListener = () => window.removeEventListener('scroll', onScroll);
    });
  }

  private updateStickyHeader(): void {
    const offset = window.scrollY || document.documentElement.scrollTop || 0;
    const header = document.querySelector('.sticky-wrapper');
    if (!header) return;

    if (offset > 500) {
      header.classList.add('header-sticky');
    } else {
      header.classList.remove('header-sticky');
    }
  }

  private initBrowserPlugins(): void {
    this.pluginInitTimer = setTimeout(() => {
      const mobileMenu = $('.mobile-menu-wrapper');
      if (mobileMenu.length && typeof mobileMenu.mobilemenu === 'function') {
        mobileMenu.mobilemenu();
      }
    }, 200);

    this.lazyLoadFontAwesome();
    this.initShapeMockup();
    this.initStickyHeader();
  }

  private lazyLoadFontAwesome() {
    if (!this.isBrowser) return;

    const existing = document.getElementById('fa-stylesheet');
    if (!existing) {
      const link = document.createElement('link');
      link.id = 'fa-stylesheet';
      link.rel = 'stylesheet';
      link.href = 'assets/fontawesome/css/all.min.css';
      document.head.appendChild(link);
    }
  }

  private initShapeMockup(): void {
    if (this.isBrowser && $('.shape-mockup').length && typeof $('.shape-mockup').shapeMockup === 'function') {
      $('.shape-mockup').shapeMockup();
    }
  }

  private initStickyHeader(): void {
    if (this.isBrowser && $('.sticky-wrapper').length && typeof $('.sticky-wrapper').stick_in_parent === 'function') {
      $('.sticky-wrapper').stick_in_parent();
    }
  }

}
