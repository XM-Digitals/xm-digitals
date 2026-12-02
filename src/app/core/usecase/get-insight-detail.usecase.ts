import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { UseCaseParam } from '../base/base.usecase';
import { GetInsight } from '../domain/insight.domain';
import { GetInsightDetailParams, InsightRepository } from '../repository/insight.repository';

@Injectable({
  providedIn: 'root',
})
export class GetInsightDetailUsecase implements UseCaseParam<GetInsightDetailParams, GetInsight> {
  constructor(private readonly repository: InsightRepository) {}

  execute(params: GetInsightDetailParams): Observable<GetInsight> {
    return this.repository.getInsightDetail(params);
  }
}