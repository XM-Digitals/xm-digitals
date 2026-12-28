import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { MonoTypeOperatorFunction, Observable, throwError, timer } from 'rxjs';
import { catchError, map, retry } from 'rxjs/operators';

import { Environment } from '../../../../environments/environment';
import { GetInsight, GetListInsight } from '../../../core/domain/insight.domain';
import {
  GetInsightDetailParams,
  GetListInsightParams,
  InsightRepository,
} from '../../../core/repository/insight.repository';
import { HttpInsightDetailEntity, HttpListInsightEntity } from './http-insight-entity';
import {
  HttpInsightDetailRepositoryMapper,
  HttpListInsightRepositoryMapper,
} from './http-insight-repository.mapper';

@Injectable({
  providedIn: 'root',
})
export class HttpInsightRepository extends InsightRepository {
  private readonly apiUrl = Environment.serviceInsight;
  private readonly listMapper = new HttpListInsightRepositoryMapper();
  private readonly detailMapper = new HttpInsightDetailRepositoryMapper();

  constructor(private readonly http: HttpClient) {
    super();
  }

  /**
   * Retry transient failures (network errors, Cloudflare rate limits, 5xx).
   * Prerender requests several insight pages in parallel, so a short backoff
   * prevents a transient 429 from producing an empty/invalid static page.
   */
  private retryTransient<T>(): MonoTypeOperatorFunction<T> {
    return retry<T>({
      count: 4,
      delay: (error: unknown, retryCount: number) => {
        if (!this.isTransientError(error)) {
          return throwError(() => error);
        }
        const baseDelay = 2000 * Math.pow(2, retryCount - 1);
        const jitter = Math.floor(Math.random() * 500);
        return timer(baseDelay + jitter);
      },
    });
  }

  private isTransientError(error: unknown): boolean {
    if (!(error instanceof HttpErrorResponse)) return false;
    return error.status === 0 || error.status === 429 || error.status >= 500;
  }

  getListInsight(params?: GetListInsightParams): Observable<GetListInsight> {
    let httpParams = new HttpParams();

    if (params?.slugCategory && params.slugCategory.toLowerCase() !== 'all') {
      httpParams = httpParams.set('slugCategory', params.slugCategory.trim());
    } else if (params?.category && params.category.toLowerCase() !== 'all') {
      httpParams = httpParams.set('category', params.category.trim());
    }

    return this.http.get<HttpListInsightEntity>(this.apiUrl, { params: httpParams }).pipe(map((res) => {
      if (!res || res.status?.code !== 0 || !Array.isArray(res.data)) {
        throw new Error(res?.status?.message || 'Failed to load insights.');
      }
      return this.listMapper.mapData(res);
    }),
    this.retryTransient(),
    catchError((err: unknown) => {
      const message =
        err instanceof Error ? err.message : 'Unable to fetch insight list.';
      return throwError(() => new Error(message));
    }));
  }

  getInsightDetail(params: GetInsightDetailParams): Observable<GetInsight> {
    const cleanSlug = params.slug.trim();
    const detailUrl = `${this.apiUrl}/${encodeURIComponent(cleanSlug)}`;

    return this.http.get<HttpInsightDetailEntity>(detailUrl).pipe(map((res) => {
      if (!res || res.status?.code !== 0 || !res.data) {
        throw new Error(res?.status?.message || 'Insight detail not found.');
      }
      return this.detailMapper.mapData(res);
    }),
    this.retryTransient(),
    catchError((err: unknown) => {
      const message =
        err instanceof Error ? err.message : 'Unable to fetch insight detail.';
      return throwError(() => new Error(message));
    }));
  }
}