import type { GetMyBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/get_my_business_application_usecase_dto.js';
import type { BusinessApplicationDetailResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
export interface IGetMyBusinessApplicationUseCase {
    execute(data: GetMyBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationDetailResponseDTO | null>;
}
//# sourceMappingURL=get_my_business_application_usecase_interface.d.ts.map