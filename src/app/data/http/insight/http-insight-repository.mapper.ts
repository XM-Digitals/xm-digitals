import { MapperEmpty } from '../../../core/base/base.mapper';
import { GetInsight, GetListInsight } from '../../../core/domain/insight.domain';
import { HttpInsightDetailEntity, HttpListInsightEntity } from './http-insight-entity';

export class HttpListInsightRepositoryMapper extends MapperEmpty<HttpListInsightEntity, GetListInsight> {
  mapData(response: HttpListInsightEntity): GetListInsight {
    return {
      status: response.status,
      data: Array.isArray(response.data) ? response.data : [],
    };
  }
}

export class HttpInsightDetailRepositoryMapper extends MapperEmpty<HttpInsightDetailEntity, GetInsight> {
  mapData(response: HttpInsightDetailEntity): GetInsight {
    const normalizedData = Array.isArray(response.data)
      ? response.data
      : response.data
        ? [response.data]
        : [];

    return {
      status: response.status,
      data: normalizedData,
    };
  }
}