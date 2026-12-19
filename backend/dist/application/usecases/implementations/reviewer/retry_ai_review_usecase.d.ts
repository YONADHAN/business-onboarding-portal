import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { IAiReviewTrigger } from '../../../../domain/services/ai_review_trigger.interface.js';
import type { RetryAiReviewUseCaseRequestDTO } from '../../../dtos/reviewer/retry_ai_review_usecase_dto.js';
import type { IRetryAiReviewUseCase } from '../../interfaces/reviewer/retry_ai_review_usecase_interface.js';
export declare class RetryAiReviewUseCase implements IRetryAiReviewUseCase {
    private _businessApplicationRepository;
    private _aiReviewTrigger;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _aiReviewTrigger: IAiReviewTrigger);
    execute({ applicationUUID }: RetryAiReviewUseCaseRequestDTO): Promise<void>;
}
//# sourceMappingURL=retry_ai_review_usecase.d.ts.map