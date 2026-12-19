import { inject, injectable } from 'tsyringe';
import { assertApplicationFound, assertApplicationOwner } from '../../../../domain/policies/application_access_policy.js';
import { assertEditable } from '../../../../domain/policies/application_status_policy.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { ICloudinaryFileStorageService } from '../../../../domain/services/cloudinary_file_storage_service.interface.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { omitUndefined } from '../../../../shared/utils/object_utils.js';
import type { BusinessApplicationResponseDTO } from '../../../dtos/business_application/business_application_common_dto.js';
import type { UpdateBusinessApplicationUseCaseRequestDTO } from '../../../dtos/business_application/update_business_application_usecase_dto.js';
import {
  deleteApplicationDocument,
  uploadApplicationDocument,
} from '../../helpers/business_application/application_document_helper.js';
import type { IUpdateBusinessApplicationUseCase } from '../../interfaces/business_application/update_business_application_usecase_interface.js';
import { mapBusinessApplicationResponse } from '../../mapper/business_application/business_application_response_mapper.js';

@injectable()
export class UpdateBusinessApplicationUseCase implements IUpdateBusinessApplicationUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('ICloudinaryFileStorageService')
    private _fileStorageService: ICloudinaryFileStorageService,
  ) {}

  async execute({
    applicationUUID,
    userUUID,
    fields,
    file,
  }: UpdateBusinessApplicationUseCaseRequestDTO): Promise<BusinessApplicationResponseDTO> {
    const application = await this._businessApplicationRepository.findOne({ applicationUUID });
    assertApplicationFound(application);
    assertApplicationOwner(application, userUUID);
    assertEditable(application.status);

    const newDocument = file
      ? await uploadApplicationDocument(this._fileStorageService, file, userUUID)
      : null;

    const updatedApplication = await this._businessApplicationRepository.update(
      { applicationUUID, status: ApplicationStatus.DRAFT },
      {
        ...omitUndefined(fields),
        ...(newDocument && { document: newDocument }),
      },
    );

    if (!updatedApplication) {
      if (newDocument) {
        await deleteApplicationDocument(this._fileStorageService, newDocument);
      }
      throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_EDITABLE, HTTP_STATUS_CODE.CONFLICT);
    }

    if (newDocument && application.document) {
      await deleteApplicationDocument(this._fileStorageService, application.document);
    }

    return mapBusinessApplicationResponse(updatedApplication);
  }
}
