import type { BusinessApplicationFieldsDTO, UploadedDocumentDTO } from './business_application_common_dto.js';
export interface CreateBusinessApplicationUseCaseRequestDTO {
    userUUID: string;
    fields: BusinessApplicationFieldsDTO;
    file: UploadedDocumentDTO | null;
}
//# sourceMappingURL=create_business_application_usecase_dto.d.ts.map