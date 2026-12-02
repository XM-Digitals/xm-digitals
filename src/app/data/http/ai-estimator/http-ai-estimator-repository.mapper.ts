import { GetAiEstimator } from '../../../core/domain/ai-estimator.domain';
import { MapperEmpty } from '../../../core/base/base.mapper';
import { HttpAiEstimatorEntity } from './http-ai-estimator-entity';

export class HttpAiEstimatorRepositoryMapper extends MapperEmpty<HttpAiEstimatorEntity, GetAiEstimator> {
  mapData(response: HttpAiEstimatorEntity): GetAiEstimator {
    return {
      status: response.status,
      data: response.data,
      meta: response.meta,
    };
  }
}