import type { HydratedDocument } from 'mongoose';
import { BaseRepository } from '../base_repository.js';
import { type IBusinessApplicationModel } from '../../database/mongo/models/business_application_model.js';
import type { IApplicationEntity } from '../../../domain/models/application_entity.js';
import { ApplicationStatus } from '../../../shared/constants/enum.js';
import type { IBusinessApplicationRepository } from '../../../domain/repositories/business_application/business_application_repository.interface.js';
export declare class BusinessApplicationRepository extends BaseRepository<IBusinessApplicationModel, IApplicationEntity> implements IBusinessApplicationRepository {
    constructor();
    protected toEntity(model: HydratedDocument<IBusinessApplicationModel>): IApplicationEntity;
    protected toModel(entity: Partial<IApplicationEntity>): Partial<IBusinessApplicationModel>;
    findLatestByUserUUID(userUUID: string): Promise<IApplicationEntity | null>;
    claimForAiReview(applicationUUID: string, claimableStatuses: ApplicationStatus[], staleClaimBefore: Date): Promise<IApplicationEntity | null>;
    findPendingAiReviews(limit: number, staleClaimBefore: Date): Promise<IApplicationEntity[]>;
    findSubmittedForReviewer(page: number, limit: number, status: ApplicationStatus | null): Promise<{
        data: IApplicationEntity[];
        total: number;
    }>;
}
//# sourceMappingURL=business_application.repository.d.ts.map