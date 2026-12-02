import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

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
    catchError((err: unknown) => {
      const message =
        err instanceof Error ? err.message : 'Unable to fetch insight detail.';
      return throwError(() => new Error(message));
    }));
  }
}