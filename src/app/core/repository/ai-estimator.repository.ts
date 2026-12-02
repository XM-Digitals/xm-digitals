import { Observable } from 'rxjs';
import { PostAiEstimator } from '../domain/ai-estimator.domain';

export interface AiEstimatorPrompt {
  prompt: string;
}

export abstract class AiEstimatorRepository {
  abstract postAiEstimator(prompt: AiEstimatorPrompt): Observable<PostAiEstimator>;
}