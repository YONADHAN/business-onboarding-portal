import type { SubmitBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/submit_business_application_usecase_dto.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
export interface ISubmitBusinessApplicationUseCase {
    execute(data: SubmitBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO>;
}
//# sourceMappingURL=submit_business_application_usecase_interface.d.ts.map