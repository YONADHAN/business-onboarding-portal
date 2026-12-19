import type { IAiReviewEntity } from '../../../../domain/models/ai_review_entity.js';
import type { AiReviewResult } from '../../../validation/ai_review/ai_review_result_schema.js';
export declare const mapAiReviewResultToEntity: (aiReviewUUID: string, applicationUUID: string, result: AiReviewResult) => Omit<IAiReviewEntity, '_id' | 'createdAt' | 'updatedAt'>;
//# sourceMappingURL=ai_review_entity_mapper.d.ts.map