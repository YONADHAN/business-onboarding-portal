import type { GetBusinessApplicationByIdUseCaseRequestDTO } from '../../../dtos/business_application/get_business_application_by_id_usecase_dto.js';
import type { BusinessApplicationDetailResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
export interface IGetBusinessApplicationByIdUseCase {
    execute(data: GetBusinessApplicationByIdUseCaseRequestDTO): Promise<BusinessApplicationDetailResponseDTO>;
}
//# sourceMappingURL=get_business_application_by_id_usecase_interface.d.ts.map