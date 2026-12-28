import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, UrlSerializer, withViewTransitions } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localeId from '@angular/common/locales/id';
import { routes } from './app.routes';
import { TrailingSlashUrlSerializer } from './core/routing/trailing-slash-url-serializer';
import { provideClientHydration, withEventReplay, withNoIncrementalHydration } from '@angular/platform-browser';

import { AiEstimatorRepository } from './core/repository/ai-estimator.repository';
import { HttpAiEstimatorRepository } from './data/http/ai-estimator/http-ai-estimator.repository';
import { SitemapRepository } from './core/repository/sitemap.repository';
import { HttpSitemapRepository } from './data/http/sitemap/http-sitemap.repository';
import { InsightRepository } from './core/repository/insight.repository';
import { HttpInsightRepository } from './data/http/insight/http-insight.repository';

registerLocaleData(localeId);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withViewTransitions()),
    { provide: UrlSerializer, useClass: TrailingSlashUrlSerializer },
    provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
    provideHttpClient(withFetch()),
    { provide: LOCALE_ID, useValue: 'id-ID' },
    {
      provide: AiEstimatorRepository,
      useClass: HttpAiEstimatorRepository,
    },
    {
      provide: SitemapRepository,
      useClass: HttpSitemapRepository,
    },
    { 
      provide: InsightRepository, 
      useClass: HttpInsightRepository, 
    }
  ],
};