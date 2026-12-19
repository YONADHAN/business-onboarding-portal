import type { AiProvider } from '../../../shared/constants/enum.js';
import type { AiReviewModelOutput } from '../../validation/ai_review/ai_review_result_schema.js';
export interface ReviewBusinessApplicationUseCaseRequestDTO {
    applicationUUID: string;
}
export interface AiReviewOutcomeDTO {
    provider: AiProvider;
    model: string;
    output: AiReviewModelOutput;
}
//# sourceMappingURL=review_business_application_usecase_dto.d.ts.map