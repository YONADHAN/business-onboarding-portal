import type { IApplicationEntity } from '../../../../domain/models/application_entity.js';
import type { IAiReviewEntity } from '../../../../domain/models/ai_review_entity.js';
import type { AiReviewResponseDTO, AiReviewSummaryDTO, ReviewerApplicationDetailDTO, ReviewerApplicationListItemDTO } from '../../../dtos/reviewer/reviewer_common_dto.js';
export declare const mapAiReviewSummary: (review: IAiReviewEntity) => AiReviewSummaryDTO;
export declare const mapAiReviewResponse: (review: IAiReviewEntity) => AiReviewResponseDTO;
export declare const mapReviewerApplicationListItem: (application: IApplicationEntity, review: IAiReviewEntity | null) => ReviewerApplicationListItemDTO;
export declare const mapReviewerApplicationDetail: (application: IApplicationEntity, review: IAiReviewEntity | null) => ReviewerApplicationDetailDTO;
//# sourceMappingURL=reviewer_application_mapper.d.ts.map