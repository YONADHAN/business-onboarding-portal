import { BaseRepository } from '../base_repository.js';
import { type IUserModel } from '../../database/mongo/models/user_model.js';
import type { IUserEntity } from '../../../domain/models/user_entity.js';
import type { HydratedDocument } from 'mongoose';
import type { IUserRepository } from '../../../domain/repositories/authentication/user_repository.interface.js';
export declare class UserRepository extends BaseRepository<IUserModel, IUserEntity> implements IUserRepository {
    constructor();
    protected toEntity(model: HydratedDocument<IUserModel>): IUserEntity;
    protected toModel(entity: Partial<IUserEntity>): Partial<IUserModel>;
}
//# sourceMappingURL=user.repository.d.ts.map