import type { ICloudinaryFileStorageService, IUploadFileResponse, StorageResourceType } from '../../domain/services/cloudinary_file_storage_service.interface.js';
export declare class CloudinaryFileStorageService implements ICloudinaryFileStorageService {
    constructor();
    uploadFile({ buffer, folder_name, file_name, resource_type, }: {
        buffer: Buffer;
        folder_name: string;
        file_name: string;
        resource_type: StorageResourceType;
    }): Promise<IUploadFileResponse>;
    deleteFile(public_id: string, resource_type: string): Promise<void>;
}
//# sourceMappingURL=cloudinary_file_storage_service.d.ts.map