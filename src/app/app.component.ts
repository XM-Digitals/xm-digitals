import { Component, DestroyRef, inject, OnInit, ViewEncapsulation, Inject, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // Wajib untuk cek lingkungan
import { Router, NavigationEnd } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';

import { MainComponent } from './components/main/main.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MainComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnInit {
  private isBrowser: boolean;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) platformId: Object // Inject platform ID
  ) {
    // Tentukan apakah kita sedang berada di browser atau server
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    // Hanya jalankan window.scrollTo jika berada di browser
    if (this.isBrowser) {
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe((event) => {
        // Samakan URL di address bar dengan URL hasil serialisasi router (trailing slash)
        const canonicalUrl = event.urlAfterRedirects;
        const canonicalPath = canonicalUrl.split(/[?#]/)[0] || '/';
        if (
          window.location.pathname !== canonicalPath &&
          !/\.[a-zA-Z0-9]+$/.test(window.location.pathname)
        ) {
          window.history.replaceState(window.history.state, '', canonicalUrl);
        }
        window.scrollTo(0, 0);
      });
    }
  }
}
