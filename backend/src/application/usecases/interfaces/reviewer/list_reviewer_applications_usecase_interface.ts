import type {
  ListReviewerApplicationsUseCaseRequestDTO,
  ListReviewerApplicationsUseCaseResponseDTO,
} from '../../../dtos/reviewer/list_reviewer_applications_usecase_dto.js';

export interface IListReviewerApplicationsUseCase {
  execute(data: ListReviewerApplicationsUseCaseRequestDTO): Promise<ListReviewerApplicationsUseCaseResponseDTO>;
}
