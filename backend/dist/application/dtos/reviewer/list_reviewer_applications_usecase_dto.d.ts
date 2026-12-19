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
//# sourceMappingURL=list_reviewer_applications_usecase_dto.d.ts.map