import type { IApplicationDocument } from '../../../../domain/models/application_entity.js';
import type {
  ICloudinaryFileStorageService,
  StorageResourceType,
} from '../../../../domain/services/cloudinary_file_storage_service.interface.js';
import { BUSINESS_APPLICATION_DOCUMENT_FOLDER } from '../../../../shared/constants/constants.js';
import type { UploadedDocumentDTO } from '../../../dtos/business_application/business_application_common_dto.js';

const PDF_MIME_TYPE = 'application/pdf';

const getResourceType = (mimeType: string): StorageResourceType =>
  mimeType === PDF_MIME_TYPE ? 'raw' : 'image';

const getFileName = (userUUID: string, mimeType: string): string => {
  const baseName = `${userUUID}_${Date.now()}`;
  return mimeType === PDF_MIME_TYPE ? `${baseName}.pdf` : baseName;
};

export const uploadApplicationDocument = async (
  fileStorageService: ICloudinaryFileStorageService,
  file: UploadedDocumentDTO,
  userUUID: string,
): Promise<IApplicationDocument> => {
  const uploaded = await fileStorageService.uploadFile({
    buffer: file.buffer,
    folder_name: BUSINESS_APPLICATION_DOCUMENT_FOLDER,
    file_name: getFileName(userUUID, file.mimeType),
    resource_type: getResourceType(file.mimeType),
  });

  return {
    url: uploaded.url,
    publicId: uploaded.public_id,
    resourceType: uploaded.resource_type,
    fileName: file.originalName,
    mimeType: file.mimeType,
  };
};

export const deleteApplicationDocument = async (
  fileStorageService: ICloudinaryFileStorageService,
  document: IApplicationDocument,
): Promise<void> => {
  await fileStorageService
    .deleteFile(document.publicId, document.resourceType)
    .catch(() => undefined);
};
