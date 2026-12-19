var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { v2 as cloudinary } from 'cloudinary';
import { injectable } from 'tsyringe';
import streamifier from 'streamifier';
import { config } from '../../shared/config/env.validation.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE, } from '../../shared/constants/constants.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';
cloudinary.config({
    cloud_name: config.cloudinary.cloud_name,
    api_key: config.cloudinary.cloud_api_key,
    api_secret: config.cloudinary.cloud_api_secret,
    secure: true,
});
let CloudinaryFileStorageService = class CloudinaryFileStorageService {
    constructor() { }
    async uploadFile({ buffer, folder_name, file_name, resource_type, }) {
        return new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream({
                resource_type,
                folder: folder_name,
                public_id: file_name,
            }, (error, result) => {
                if (error || !result) {
                    return reject(new CustomError(ERROR_MESSAGES.CLOUDINARY_UPLOAD_FAILED, HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR));
                }
                resolve({
                    url: result.secure_url,
                    public_id: result.public_id,
                    resource_type: result.resource_type,
                });
            });
            streamifier.createReadStream(buffer).pipe(uploadStream);
        });
    }
    async deleteFile(public_id, resource_type) {
        await cloudinary.uploader.destroy(public_id, {
            resource_type,
        });
    }
};
CloudinaryFileStorageService = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], CloudinaryFileStorageService);
export { CloudinaryFileStorageService };
//# sourceMappingURL=cloudinary_file_storage_service.js.map