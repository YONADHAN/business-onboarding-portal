import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { BusinessApplicationDetailResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { GetMyBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/get_my_business_application_usecase_dto.js';
import type { IGetMyBusinessApplicationUseCase } from '../../interfaces/business_application/get_my_business_application_usecase_interface.js';
export declare class GetMyBusinessApplicationUseCase implements IGetMyBusinessApplicationUseCase {
    private _businessApplicationRepository;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository);
    execute({ userUUID, }: GetMyBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationDetailResponseDTO | null>;
}
//# sourceMappingURL=get_my_business_application_usecase.d.ts.map