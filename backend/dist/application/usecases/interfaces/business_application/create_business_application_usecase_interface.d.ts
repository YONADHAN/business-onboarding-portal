import type { CreateBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/create_business_application_usecase_dto.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
export interface ICreateBusinessApplicationUseCase {
    execute(data: CreateBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO>;
}
//# sourceMappingURL=create_business_application_usecase_interface.d.ts.map