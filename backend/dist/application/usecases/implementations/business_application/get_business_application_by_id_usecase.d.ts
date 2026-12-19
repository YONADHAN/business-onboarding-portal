import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { BusinessApplicationDetailResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { GetBusinessApplicationByIdUseCaseRequestDTO } from '../../../dtos/business_application/get_business_application_by_id_usecase_dto.js';
import type { IGetBusinessApplicationByIdUseCase } from '../../interfaces/business_application/get_business_application_by_id_usecase_interface.js';
export declare class GetBusinessApplicationByIdUseCase implements IGetBusinessApplicationByIdUseCase {
    private _businessApplicationRepository;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository);
    execute({ applicationUUID, userUUID, }: GetBusinessApplicationByIdUseCaseRequestDTO): Promise<BusinessApplicationDetailResponseDTO>;
}
//# sourceMappingURL=get_business_application_by_id_usecase.d.ts.map