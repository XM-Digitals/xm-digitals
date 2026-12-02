import { Insight, ListInsight } from '../../../core/domain/insight.domain';

export interface HttpListInsightEntity {
  status: {
    code: number;
    message: string;
  };
  data: ListInsight[] | null;
}

export interface HttpInsightDetailEntity {
  status: {
    code: number;
    message: string;
  };
  data: Insight | Insight[] | null;
}