import { Observable } from 'rxjs';
import { GetAiEstimator } from '../model/ai-estimator.model';

export interface AiEstimatorPrompt {
  prompt: string;
}

export abstract class AiEstimatorRepository {
  abstract getAiEstimator(prompt: AiEstimatorPrompt): Observable<GetAiEstimator>;
}