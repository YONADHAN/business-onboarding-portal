import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { ICloudinaryFileStorageService } from '../../../../domain/services/cloudinary_file_storage_service.interface.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { CreateBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/create_business_application_usecase_dto.js';
import type { ICreateBusinessApplicationUseCase } from '../../interfaces/business_application/create_business_application_usecase_interface.js';
export declare class CreateBusinessApplicationUseCase implements ICreateBusinessApplicationUseCase {
    private _businessApplicationRepository;
    private _counterRepository;
    private _fileStorageService;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _counterRepository: ICounterRepository, _fileStorageService: ICloudinaryFileStorageService);
    execute({ userUUID, fields, file, }: CreateBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO>;
}
//# sourceMappingURL=create_business_application_usecase.d.ts.map