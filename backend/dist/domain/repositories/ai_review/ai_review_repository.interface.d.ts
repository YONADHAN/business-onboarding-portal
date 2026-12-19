import type { IAiReviewModel } from '../../../infrastructure/database/mongo/models/ai_review_model.js';
import type { IAiReviewEntity } from '../../models/ai_review_entity.js';
import type { IBaseRepository } from '../base_repository.interface.js';
export interface IAiReviewRepository extends IBaseRepository<IAiReviewModel, IAiReviewEntity> {
    findAiReviewByApplicationId(applicationUUID: string): Promise<IAiReviewEntity | null>;
    findLatestByApplicationIds(applicationUUIDs: string[]): Promise<IAiReviewEntity[]>;
}
//# sourceMappingURL=ai_review_repository.interface.d.ts.map