import { Observable } from 'rxjs';
import { GetAiEstimator } from '../domain/ai-estimator.domain';

export interface AiEstimatorPrompt {
  prompt: string;
}

export abstract class AiEstimatorRepository {
  abstract getAiEstimator(prompt: AiEstimatorPrompt): Observable<GetAiEstimator>;
}