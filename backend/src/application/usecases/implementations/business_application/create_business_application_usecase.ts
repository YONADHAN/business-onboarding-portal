import { inject, injectable } from 'tsyringe';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { ICloudinaryFileStorageService } from '../../../../domain/services/cloudinary_file_storage_service.interface.js';
import { CounterRepositoryKey, ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { CreateBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/create_business_application_usecase_dto.js';
import { uploadApplicationDocument } from '../../helpers/business_application/application_document_helper.js';
import type { ICreateBusinessApplicationUseCase } from '../../interfaces/business_application/create_business_application_usecase_interface.js';
import { mapBusinessApplicationResponse } from '../../mapper/business_application/business_application_response_mapper.js';

@injectable()
export class CreateBusinessApplicationUseCase implements ICreateBusinessApplicationUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('ICounterRepository')
    private _counterRepository: ICounterRepository,
    @inject('ICloudinaryFileStorageService')
    private _fileStorageService: ICloudinaryFileStorageService,
  ) {}

  async execute({
    userUUID,
    fields,
    file,
  }: CreateBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO> {
    const existingApplication = await this._businessApplicationRepository.findLatestByUserUUID(userUUID);
    if (existingApplication) {
      throw new CustomError(ERROR_MESSAGES.APPLICATION_ALREADY_EXISTS, HTTP_STATUS_CODE.CONFLICT);
    }

    const document = file
      ? await uploadApplicationDocument(this._fileStorageService, file, userUUID)
      : null;

    const applicationUUID = await this._counterRepository.createNextUniqueId(
      CounterRepositoryKey.APPLICATION,
    );

    const application = await this._businessApplicationRepository.create({
      applicationUUID,
      userUUID,
      ...fields,
      document,
      status: ApplicationStatus.DRAFT,
      decision: null,
      decisionNote: null,
      decidedBy: null,
      decidedByName: null,
      decidedAt: null,
      submittedAt: null,
    });

    return mapBusinessApplicationResponse(application);
  }
}
