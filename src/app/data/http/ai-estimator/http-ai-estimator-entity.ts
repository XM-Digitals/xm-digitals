import { AiEstimator } from '../../../core/model/ai-estimator.model';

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