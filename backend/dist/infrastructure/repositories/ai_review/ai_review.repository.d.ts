import type { HydratedDocument } from 'mongoose';
import { BaseRepository } from '../base_repository.js';
import { type IAiReviewModel } from '../../database/mongo/models/ai_review_model.js';
import type { IAiReviewEntity } from '../../../domain/models/ai_review_entity.js';
import type { IAiReviewRepository } from '../../../domain/repositories/ai_review/ai_review_repository.interface.js';
export declare class AiReviewRepository extends BaseRepository<IAiReviewModel, IAiReviewEntity> implements IAiReviewRepository {
    constructor();
    protected toEntity(model: HydratedDocument<IAiReviewModel>): IAiReviewEntity;
    protected toModel(entity: Partial<IAiReviewEntity>): Partial<IAiReviewModel>;
    findAiReviewByApplicationId(applicationUUID: string): Promise<IAiReviewEntity | null>;
    findLatestByApplicationIds(applicationUUIDs: string[]): Promise<IAiReviewEntity[]>;
}
//# sourceMappingURL=ai_review.repository.d.ts.map