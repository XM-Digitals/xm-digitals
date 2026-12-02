import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { UseCaseParam } from '../base/base.usecase';
import { PostAiEstimator } from '../domain/ai-estimator.domain';
import { AiEstimatorPrompt, AiEstimatorRepository } from '../repository/ai-estimator.repository';

@Injectable({
  providedIn: 'root',
})
export class PostAiEstimatorUsecase implements UseCaseParam<AiEstimatorPrompt, PostAiEstimator> {
  constructor(private readonly repository: AiEstimatorRepository) {}

  execute(prompt: AiEstimatorPrompt): Observable<PostAiEstimator> {
    return this.repository.postAiEstimator(prompt);
  }
}