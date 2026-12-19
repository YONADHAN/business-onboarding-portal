import type { UpdateBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/update_business_application_usecase_dto.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
export interface IUpdateBusinessApplicationUseCase {
    execute(data: UpdateBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO>;
}
//# sourceMappingURL=update_business_application_usecase_interface.d.ts.map