import { Observable } from 'rxjs';
import { GetInsight, GetListInsight } from '../domain/insight.domain';

export interface GetListInsightParams {
  category?: string;
  slugCategory?: string;
}

export interface GetInsightDetailParams {
  slug: string;
}

export abstract class InsightRepository {
  abstract getListInsight(params?: GetListInsightParams): Observable<GetListInsight>;
  abstract getInsightDetail(params: GetInsightDetailParams): Observable<GetInsight>;
}