import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { UseCaseParam } from '../base/base.usecase';
import { GetAiEstimator } from '../domain/ai-estimator.domain';
import { AiEstimatorPrompt, AiEstimatorRepository } from '../repository/ai-estimator.repository';

@Injectable({
  providedIn: 'root',
})
export class GetAiEstimatorUsecase implements UseCaseParam<AiEstimatorPrompt, GetAiEstimator> {
  constructor(private readonly repository: AiEstimatorRepository) {}

  execute(prompt: AiEstimatorPrompt): Observable<GetAiEstimator> {
    return this.repository.getAiEstimator(prompt);
  }
}