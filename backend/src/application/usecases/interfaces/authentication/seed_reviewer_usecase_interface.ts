import type { SeedReviewerUseCaseRequestDTO } from '../../../dtos/authentication/seed_reviewer_usecase_dto.js';

export interface ISeedReviewerUseCase {
  execute(data: SeedReviewerUseCaseRequestDTO): Promise<boolean>;
}
