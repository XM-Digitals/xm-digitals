import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { UseCaseParam } from '../base/base.usecase';
import { GetListInsight } from '../domain/insight.domain';
import { GetListInsightParams, InsightRepository } from '../repository/insight.repository';

@Injectable({
  providedIn: 'root',
})
export class GetListInsightUsecase implements UseCaseParam<GetListInsightParams | undefined, GetListInsight> {
  constructor(private readonly repository: InsightRepository) {}

  execute(params?: GetListInsightParams): Observable<GetListInsight> {
    return this.repository.getListInsight(params);
  }
}