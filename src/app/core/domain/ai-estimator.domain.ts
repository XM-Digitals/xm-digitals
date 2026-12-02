export interface PostAiEstimator {
  status: {
    code: number;
    message: string;
  };
  data: AiEstimator| null;
  meta?: {
    latencyMs: number;
    edgeLocation: string;
    model: string;
    cached?: boolean;
  };
}

export interface AiEstimator {
  architecture: {
    pattern: string;
    stack: string;
    summary: string;
  };
  securityLayer: {
    controls: string[];
    complianceNote: string;
  };
  deliveryPhases: {
    estimatedTimeline: string;
    mvp: string;
    scale: string;
  };
}