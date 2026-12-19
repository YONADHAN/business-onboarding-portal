import type { IOtpEntity } from '../../../domain/models/otp_entity.js';
import { type IOtpModel } from '../../database/mongo/models/otp_model.js';
import { BaseRepository } from '../base_repository.js';
import type { HydratedDocument } from 'mongoose';
import type { IOtpRepository } from '../../../domain/repositories/authentication/otp_repository.interface.js';
export declare class OtpRepository extends BaseRepository<IOtpModel, IOtpEntity> implements IOtpRepository {
    constructor();
    protected toEntity(model: HydratedDocument<IOtpModel>): IOtpEntity;
    protected toModel(entity: Partial<IOtpEntity>): Partial<IOtpModel>;
    findLatestOtp(email: string): Promise<IOtpEntity | null>;
}
//# sourceMappingURL=otp.repository.d.ts.map