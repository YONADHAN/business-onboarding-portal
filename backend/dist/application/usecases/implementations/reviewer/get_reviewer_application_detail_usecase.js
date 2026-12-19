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
import { assertApplicationFound } from '../../../../domain/policies/application_access_policy.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { mapReviewerApplicationDetail } from '../../mapper/reviewer/reviewer_application_mapper.js';
let GetReviewerApplicationDetailUseCase = class GetReviewerApplicationDetailUseCase {
    _businessApplicationRepository;
    _aiReviewRepository;
    constructor(_businessApplicationRepository, _aiReviewRepository) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._aiReviewRepository = _aiReviewRepository;
    }
    async execute({ applicationUUID, }) {
        const application = await this._businessApplicationRepository.findOne({ applicationUUID });
        assertApplicationFound(application);
        if (application.status === ApplicationStatus.DRAFT) {
            throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_FOUND, HTTP_STATUS_CODE.NOT_FOUND);
        }
        const review = await this._aiReviewRepository.findAiReviewByApplicationId(applicationUUID);
        return mapReviewerApplicationDetail(application, review);
    }
};
GetReviewerApplicationDetailUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('IAiReviewRepository')),
    __metadata("design:paramtypes", [Object, Object])
], GetReviewerApplicationDetailUseCase);
export { GetReviewerApplicationDetailUseCase };
//# sourceMappingURL=get_reviewer_application_detail_usecase.js.map