import type { IAiReviewTrigger } from '../../../../domain/services/ai_review_trigger.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { SubmitBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/submit_business_application_usecase_dto.js';
import type { ISubmitBusinessApplicationUseCase } from '../../interfaces/business_application/submit_business_application_usecase_interface.js';
export declare class SubmitBusinessApplicationUseCase implements ISubmitBusinessApplicationUseCase {
    private _businessApplicationRepository;
    private _aiReviewTrigger;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _aiReviewTrigger: IAiReviewTrigger);
    execute({ applicationUUID, userUUID, }: SubmitBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO>;
}
//# sourceMappingURL=submit_business_application_usecase.d.ts.map