import type { IBusinessApplicationModel } from '../../../infrastructure/database/mongo/models/business_application_model.js';
import type { IApplicationEntity } from '../../models/application_entity.js';
import type { ApplicationStatus } from '../../../shared/constants/enum.js';
import type { IBaseRepository } from '../base_repository.interface.js';
export interface IBusinessApplicationRepository extends IBaseRepository<IBusinessApplicationModel, IApplicationEntity> {
    findLatestByUserUUID(userUUID: string): Promise<IApplicationEntity | null>;
    claimForAiReview(applicationUUID: string, claimableStatuses: ApplicationStatus[], staleClaimBefore: Date): Promise<IApplicationEntity | null>;
    findPendingAiReviews(limit: number, staleClaimBefore: Date): Promise<IApplicationEntity[]>;
    findSubmittedForReviewer(page: number, limit: number, status: ApplicationStatus | null): Promise<{
        data: IApplicationEntity[];
        total: number;
    }>;
}
//# sourceMappingURL=business_application_repository.interface.d.ts.map