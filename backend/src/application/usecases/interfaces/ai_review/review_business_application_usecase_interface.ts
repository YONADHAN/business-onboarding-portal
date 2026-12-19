import type { ReviewBusinessApplicationUseCaseRequestDTO } from '../../../dtos/ai_review/review_business_application_usecase_dto.js';

export interface IReviewBusinessApplicationUseCase {
  execute(data: ReviewBusinessApplicationUseCaseRequestDTO): Promise<void>;
}
