import type { BusinessApplicationFieldsUpdateDTO, UploadedDocumentDTO } from './business_application_common_dto.js';

export interface UpdateBusinessApplicationUseCaseRequestDTO {
  applicationUUID: string;
  userUUID: string;
  fields: BusinessApplicationFieldsUpdateDTO;
  file: UploadedDocumentDTO | null;
}
