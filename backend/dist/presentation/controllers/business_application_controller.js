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
import { HTTP_STATUS_CODE, SUCCESS_MESSAGES } from '../../shared/constants/constants.js';
import { getAuthenticatedUser } from '../../shared/utils/request_user.js';
import { createBusinessApplicationValidationSchema, updateBusinessApplicationValidationSchema, } from '../validation/business_application/business_application_validation_schema.js';
import { applicationIdParamValidationSchema } from '../validation/business_application/application_id_param_validation_schema.js';
let BusinessApplicationController = class BusinessApplicationController {
    _createBusinessApplicationUseCase;
    _updateBusinessApplicationUseCase;
    _submitBusinessApplicationUseCase;
    _getMyBusinessApplicationUseCase;
    _getBusinessApplicationByIdUseCase;
    constructor(_createBusinessApplicationUseCase, _updateBusinessApplicationUseCase, _submitBusinessApplicationUseCase, _getMyBusinessApplicationUseCase, _getBusinessApplicationByIdUseCase) {
        this._createBusinessApplicationUseCase = _createBusinessApplicationUseCase;
        this._updateBusinessApplicationUseCase = _updateBusinessApplicationUseCase;
        this._submitBusinessApplicationUseCase = _submitBusinessApplicationUseCase;
        this._getMyBusinessApplicationUseCase = _getMyBusinessApplicationUseCase;
        this._getBusinessApplicationByIdUseCase = _getBusinessApplicationByIdUseCase;
    }
    async createApplication(req, res) {
        const fields = createBusinessApplicationValidationSchema.parse(req.body);
        const application = await this._createBusinessApplicationUseCase.execute({
            userUUID: getAuthenticatedUser(req).userUUID,
            fields,
            file: this.toUploadedDocument(req.file),
        });
        res.status(HTTP_STATUS_CODE.CREATED).json({
            success: true,
            message: SUCCESS_MESSAGES.APPLICATION_CREATED,
            data: application,
        });
    }
    async updateApplication(req, res) {
        const { id } = applicationIdParamValidationSchema.parse(req.params);
        const fields = updateBusinessApplicationValidationSchema.parse(req.body ?? {});
        const application = await this._updateBusinessApplicationUseCase.execute({
            applicationUUID: id,
            userUUID: getAuthenticatedUser(req).userUUID,
            fields,
            file: this.toUploadedDocument(req.file),
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.APPLICATION_UPDATED,
            data: application,
        });
    }
    async submitApplication(req, res) {
        const { id } = applicationIdParamValidationSchema.parse(req.params);
        const application = await this._submitBusinessApplicationUseCase.execute({
            applicationUUID: id,
            userUUID: getAuthenticatedUser(req).userUUID,
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.APPLICATION_SUBMITTED,
            data: application,
        });
    }
    async getMyApplication(req, res) {
        const application = await this._getMyBusinessApplicationUseCase.execute({
            userUUID: getAuthenticatedUser(req).userUUID,
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.APPLICATION_FETCHED,
            data: application,
        });
    }
    async getApplicationById(req, res) {
        const { id } = applicationIdParamValidationSchema.parse(req.params);
        const application = await this._getBusinessApplicationByIdUseCase.execute({
            applicationUUID: id,
            userUUID: getAuthenticatedUser(req).userUUID,
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.APPLICATION_FETCHED,
            data: application,
        });
    }
    toUploadedDocument(file) {
        return file
            ? { buffer: file.buffer, originalName: file.originalname, mimeType: file.mimetype }
            : null;
    }
};
BusinessApplicationController = __decorate([
    injectable(),
    __param(0, inject('ICreateBusinessApplicationUseCase')),
    __param(1, inject('IUpdateBusinessApplicationUseCase')),
    __param(2, inject('ISubmitBusinessApplicationUseCase')),
    __param(3, inject('IGetMyBusinessApplicationUseCase')),
    __param(4, inject('IGetBusinessApplicationByIdUseCase')),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object])
], BusinessApplicationController);
export { BusinessApplicationController };
//# sourceMappingURL=business_application_controller.js.map