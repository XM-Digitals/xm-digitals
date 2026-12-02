export interface Mapper<I, O> {
  mapFrom(param: I): O;
}

export abstract class MapperEmpty<I, O> {
  mapFrom(param: I): O {
    throw new Error('Method not implemented');
  }
}