import type { SeedReviewerUseCaseRequestDTO } from '../../../dtos/authentication/seed_reviewer_usecase_dto.js';
export interface ISeedReviewerUseCase {
    execute(data: SeedReviewerUseCaseRequestDTO): Promise<boolean>;
}
//# sourceMappingURL=seed_reviewer_usecase_interface.d.ts.map