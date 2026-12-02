import { AiEstimator } from '../../../core/domain/ai-estimator.domain';

export interface HttpAiEstimatorEntity {
  status: {
    code: number;
    message: string;
  };
  data: AiEstimator | null;
  meta?: {
    latencyMs: number;
    edgeLocation: string;
    model: string;
    cached?: boolean;
  };
}