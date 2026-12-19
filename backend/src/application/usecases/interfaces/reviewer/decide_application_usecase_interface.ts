import type { DecideApplicationUseCaseRequestDTO } from '../../../dtos/reviewer/decide_application_usecase_dto.js';
import type { ReviewerApplicationDetailDTO } from '../../../dtos/reviewer/reviewer_common_dto.js';

export interface IDecideApplicationUseCase {
  execute(data: DecideApplicationUseCaseRequestDTO): Promise<ReviewerApplicationDetailDTO>;
}
