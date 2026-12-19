var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { inject, injectable } from 'tsyringe';
import { assertApplicationFound, assertApplicationOwner } from '../../../../domain/policies/application_access_policy.js';
import { assertEditable } from '../../../../domain/policies/application_status_policy.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { omitUndefined } from '../../../../shared/utils/object_utils.js';
import { deleteApplicationDocument, uploadApplicationDocument, } from '../../helpers/business_application/application_document_helper.js';
import { mapBusinessApplicationResponse } from '../../mapper/business_application/business_application_response_mapper.js';
let UpdateBusinessApplicationUseCase = class UpdateBusinessApplicationUseCase {
    _businessApplicationRepository;
    _fileStorageService;
    constructor(_businessApplicationRepository, _fileStorageService) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._fileStorageService = _fileStorageService;
    }
    async execute({ applicationUUID, userUUID, fields, file, }) {
        const application = await this._businessApplicationRepository.findOne({ applicationUUID });
        assertApplicationFound(application);
        assertApplicationOwner(application, userUUID);
        assertEditable(application.status);
        const newDocument = file
            ? await uploadApplicationDocument(this._fileStorageService, file, userUUID)
            : null;
        const updatedApplication = await this._businessApplicationRepository.update({ applicationUUID, status: ApplicationStatus.DRAFT }, {
            ...omitUndefined(fields),
            ...(newDocument && { document: newDocument }),
        });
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
};
UpdateBusinessApplicationUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('ICloudinaryFileStorageService')),
    __metadata("design:paramtypes", [Object, Object])
], UpdateBusinessApplicationUseCase);
export { UpdateBusinessApplicationUseCase };
//# sourceMappingURL=update_business_application_usecase.js.map