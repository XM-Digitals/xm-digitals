import { PostAiEstimator } from '../../../core/domain/ai-estimator.domain';
import { MapperEmpty } from '../../../core/base/base.mapper';
import { HttpAiEstimatorEntity } from './http-ai-estimator-entity';

export class HttpAiEstimatorRepositoryMapper extends MapperEmpty<HttpAiEstimatorEntity, PostAiEstimator> {
  mapData(response: HttpAiEstimatorEntity): PostAiEstimator {
    return {
      status: response.status,
      data: response.data,
      meta: response.meta,
    };
  }
}