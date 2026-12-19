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
import { CounterRepositoryKey, ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { uploadApplicationDocument } from '../../helpers/business_application/application_document_helper.js';
import { mapBusinessApplicationResponse } from '../../mapper/business_application/business_application_response_mapper.js';
let CreateBusinessApplicationUseCase = class CreateBusinessApplicationUseCase {
    _businessApplicationRepository;
    _counterRepository;
    _fileStorageService;
    constructor(_businessApplicationRepository, _counterRepository, _fileStorageService) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._counterRepository = _counterRepository;
        this._fileStorageService = _fileStorageService;
    }
    async execute({ userUUID, fields, file, }) {
        const existingApplication = await this._businessApplicationRepository.findLatestByUserUUID(userUUID);
        if (existingApplication) {
            throw new CustomError(ERROR_MESSAGES.APPLICATION_ALREADY_EXISTS, HTTP_STATUS_CODE.CONFLICT);
        }
        const document = file
            ? await uploadApplicationDocument(this._fileStorageService, file, userUUID)
            : null;
        const applicationUUID = await this._counterRepository.createNextUniqueId(CounterRepositoryKey.APPLICATION);
        const application = await this._businessApplicationRepository.create({
            applicationUUID,
            userUUID,
            ...fields,
            document,
            status: ApplicationStatus.DRAFT,
            decision: null,
            decisionNote: null,
            decidedBy: null,
            decidedByName: null,
            decidedAt: null,
            submittedAt: null,
        });
        return mapBusinessApplicationResponse(application);
    }
};
CreateBusinessApplicationUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('ICounterRepository')),
    __param(2, inject('ICloudinaryFileStorageService')),
    __metadata("design:paramtypes", [Object, Object, Object])
], CreateBusinessApplicationUseCase);
export { CreateBusinessApplicationUseCase };
//# sourceMappingURL=create_business_application_usecase.js.map