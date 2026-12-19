import type { ReviewerApplicationListItemDTO } from './reviewer_common_dto.js';

export interface ListReviewerApplicationsUseCaseRequestDTO {
  page: number;
  limit: number;
}

export interface ListReviewerApplicationsUseCaseResponseDTO {
  items: ReviewerApplicationListItemDTO[];
  total: number;
  page: number;
  limit: number;
}
