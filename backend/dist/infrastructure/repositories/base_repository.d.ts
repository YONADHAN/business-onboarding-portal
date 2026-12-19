import { Model, type QueryFilter, type HydratedDocument } from 'mongoose';
import type { IBaseRepository } from '../../domain/repositories/base_repository.interface.js';
export declare abstract class BaseRepository<TModel, TEntity> implements IBaseRepository<TModel, TEntity> {
    protected readonly model: Model<TModel>;
    constructor(model: Model<TModel>);
    protected abstract toEntity(model: HydratedDocument<TModel>): TEntity;
    protected abstract toModel(entity: Partial<TEntity>): Partial<TModel>;
    protected toEntityList(models: HydratedDocument<TModel>[]): TEntity[];
    create(entity: Partial<TEntity>): Promise<TEntity>;
    findOne(filter: QueryFilter<TModel>): Promise<TEntity | null>;
    findDocumentsWithPagination(filter: QueryFilter<TModel>, page: number, limit: number): Promise<{
        data: TEntity[];
        total: number;
        page: number;
        limit: number;
    }>;
    update(filter: QueryFilter<TModel>, updateData: Partial<TEntity>): Promise<TEntity | null>;
    delete(filter: QueryFilter<TModel>): Promise<boolean>;
}
//# sourceMappingURL=base_repository.d.ts.map