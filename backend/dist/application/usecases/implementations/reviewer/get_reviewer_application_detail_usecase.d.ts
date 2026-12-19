import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { GetReviewerApplicationDetailUseCaseRequestDTO } from '../../../dtos/reviewer/get_reviewer_application_detail_usecase_dto.js';
import type { ReviewerApplicationDetailDTO } from '../../../dtos/reviewer/reviewer_common_dto.js';
import type { IGetReviewerApplicationDetailUseCase } from '../../interfaces/reviewer/get_reviewer_application_detail_usecase_interface.js';
export declare class GetReviewerApplicationDetailUseCase implements IGetReviewerApplicationDetailUseCase {
    private _businessApplicationRepository;
    private _aiReviewRepository;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _aiReviewRepository: IAiReviewRepository);
    execute({ applicationUUID, }: GetReviewerApplicationDetailUseCaseRequestDTO): Promise<ReviewerApplicationDetailDTO>;
}
//# sourceMappingURL=get_reviewer_application_detail_usecase.d.ts.map