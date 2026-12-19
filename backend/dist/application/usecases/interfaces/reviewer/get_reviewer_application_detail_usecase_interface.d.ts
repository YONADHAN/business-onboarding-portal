import type { GetReviewerApplicationDetailUseCaseRequestDTO } from '../../../dtos/reviewer/get_reviewer_application_detail_usecase_dto.js';
import type { ReviewerApplicationDetailDTO } from '../../../dtos/reviewer/reviewer_common_dto.js';
export interface IGetReviewerApplicationDetailUseCase {
    execute(data: GetReviewerApplicationDetailUseCaseRequestDTO): Promise<ReviewerApplicationDetailDTO>;
}
//# sourceMappingURL=get_reviewer_application_detail_usecase_interface.d.ts.map