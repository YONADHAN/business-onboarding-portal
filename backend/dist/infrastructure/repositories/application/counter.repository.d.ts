import type { ICounterEntity } from '../../../domain/models/counter_entity.js';
import { type ICounterModel } from '../../../infrastructure/database/mongo/models/counter_model.js';
import { BaseRepository } from '../base_repository.js';
import type { HydratedDocument } from 'mongoose';
import type { ICounterRepository } from '../../../domain/repositories/application/counter_repository.interface.js';
export declare class CounterRepository extends BaseRepository<ICounterModel, ICounterEntity> implements ICounterRepository {
    constructor();
    protected toEntity(model: HydratedDocument<ICounterModel>): ICounterEntity;
    protected toModel(entity: Partial<ICounterEntity>): Partial<ICounterModel>;
    createNextUniqueId(key: string): Promise<string>;
}
//# sourceMappingURL=counter.repository.d.ts.map