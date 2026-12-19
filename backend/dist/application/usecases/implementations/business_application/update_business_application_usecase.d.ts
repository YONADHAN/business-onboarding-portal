import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { ICloudinaryFileStorageService } from '../../../../domain/services/cloudinary_file_storage_service.interface.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { UpdateBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/update_business_application_usecase_dto.js';
import type { IUpdateBusinessApplicationUseCase } from '../../interfaces/business_application/update_business_application_usecase_interface.js';
export declare class UpdateBusinessApplicationUseCase implements IUpdateBusinessApplicationUseCase {
    private _businessApplicationRepository;
    private _fileStorageService;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _fileStorageService: ICloudinaryFileStorageService);
    execute({ applicationUUID, userUUID, fields, file, }: UpdateBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO>;
}
//# sourceMappingURL=update_business_application_usecase.d.ts.map