import { BUSINESS_APPLICATION_DOCUMENT_FOLDER } from '../../../../shared/constants/constants.js';
const PDF_MIME_TYPE = 'application/pdf';
const getResourceType = (mimeType) => mimeType === PDF_MIME_TYPE ? 'raw' : 'image';
const getFileName = (userUUID, mimeType) => {
    const baseName = `${userUUID}_${Date.now()}`;
    return mimeType === PDF_MIME_TYPE ? `${baseName}.pdf` : baseName;
};
export const uploadApplicationDocument = async (fileStorageService, file, userUUID) => {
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
export const deleteApplicationDocument = async (fileStorageService, document) => {
    await fileStorageService
        .deleteFile(document.publicId, document.resourceType)
        .catch(() => undefined);
};
//# sourceMappingURL=application_document_helper.js.map