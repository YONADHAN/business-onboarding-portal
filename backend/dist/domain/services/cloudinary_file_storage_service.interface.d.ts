export type StorageResourceType = 'image' | 'raw';
export interface IUploadFileResponse {
    url: string;
    public_id: string;
    resource_type: string;
}
export interface ICloudinaryFileStorageService {
    uploadFile(data: {
        buffer: Buffer;
        folder_name: string;
        file_name: string;
        resource_type: StorageResourceType;
    }): Promise<IUploadFileResponse>;
    deleteFile(public_id: string, resource_type: string): Promise<void>;
}
//# sourceMappingURL=cloudinary_file_storage_service.interface.d.ts.map