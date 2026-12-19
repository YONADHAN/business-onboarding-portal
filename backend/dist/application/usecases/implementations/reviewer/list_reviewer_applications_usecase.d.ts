import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { ListReviewerApplicationsUseCaseRequestDTO, ListReviewerApplicationsUseCaseResponseDTO } from '../../../dtos/reviewer/list_reviewer_applications_usecase_dto.js';
import type { IListReviewerApplicationsUseCase } from '../../interfaces/reviewer/list_reviewer_applications_usecase_interface.js';
export declare class ListReviewerApplicationsUseCase implements IListReviewerApplicationsUseCase {
    private _businessApplicationRepository;
    private _aiReviewRepository;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _aiReviewRepository: IAiReviewRepository);
    execute({ page, limit, status, }: ListReviewerApplicationsUseCaseRequestDTO): Promise<ListReviewerApplicationsUseCaseResponseDTO>;
}
//# sourceMappingURL=list_reviewer_applications_usecase.d.ts.map