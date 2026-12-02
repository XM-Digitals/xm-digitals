import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { Environment } from '../../../../environments/environment';
import { AiEstimatorPrompt, AiEstimatorRepository } from '../../../core/repository/ai-estimator.repository';
import { PostAiEstimator } from '../../../core/domain/ai-estimator.domain';
import { HttpAiEstimatorEntity } from './http-ai-estimator-entity';
import { HttpAiEstimatorRepositoryMapper } from './http-ai-estimator-repository.mapper';

@Injectable({
  providedIn: 'root',
})
export class HttpAiEstimatorRepository extends AiEstimatorRepository {
  private readonly apiUrl = Environment.serviceAiEstimator;
  private readonly mapper = new HttpAiEstimatorRepositoryMapper();

  constructor(private readonly http: HttpClient) {
    super();
  }

  postAiEstimator(prompt: AiEstimatorPrompt): Observable<PostAiEstimator> {
    return this.http.post<HttpAiEstimatorEntity>(this.apiUrl, prompt).pipe(map((res) => {
      if (!res || res.status?.code !== 200 || !res.data) {
        throw new Error(res?.status?.message || 'Failed to generate estimation.');
      }
      return this.mapper.mapData(res);
    }),
    catchError((err: unknown) => {
      const message = err instanceof Error ? err.message : 'Unable to reach XM AI Engine.';
      return throwError(() => new Error(message));
    }));
  }
}