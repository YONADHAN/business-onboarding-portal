import type { IApplicationDocument } from '../../../../domain/models/application_entity.js';
import type { ICloudinaryFileStorageService } from '../../../../domain/services/cloudinary_file_storage_service.interface.js';
import type { UploadedDocumentDTO } from '../../../dtos/business_application/business_application_common_dto.js';
export declare const uploadApplicationDocument: (fileStorageService: ICloudinaryFileStorageService, file: UploadedDocumentDTO, userUUID: string) => Promise<IApplicationDocument>;
export declare const deleteApplicationDocument: (fileStorageService: ICloudinaryFileStorageService, document: IApplicationDocument) => Promise<void>;
//# sourceMappingURL=application_document_helper.d.ts.map