import type { IVerifiedEmailEntity } from "../../../domain/models/verified_email_entity.js";
import { type IVerifiedEmailModel } from "../../database/mongo/models/verified_email_model.js";
import { BaseRepository } from "../base_repository.js";
import type { HydratedDocument } from "mongoose";
import type { IVerifiedEmailRepository } from "../../../domain/repositories/authentication/verified_email_repository.interface.js";
export declare class VerifiedEmailRepository extends BaseRepository<IVerifiedEmailModel, IVerifiedEmailEntity> implements IVerifiedEmailRepository {
    constructor();
    protected toEntity(model: HydratedDocument<IVerifiedEmailModel>): IVerifiedEmailEntity;
    protected toModel(entity: Partial<IVerifiedEmailEntity>): Partial<IVerifiedEmailModel>;
}
//# sourceMappingURL=verified_email.repository.d.ts.map