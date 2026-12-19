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
import { assertEditable, assertTransition } from '../../../../domain/policies/application_status_policy.js';
import { assertReadyForSubmission } from '../../../../domain/policies/application_submission_policy.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { mapBusinessApplicationResponse } from '../../mapper/business_application/business_application_response_mapper.js';
let SubmitBusinessApplicationUseCase = class SubmitBusinessApplicationUseCase {
    _businessApplicationRepository;
    _aiReviewTrigger;
    constructor(_businessApplicationRepository, _aiReviewTrigger) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._aiReviewTrigger = _aiReviewTrigger;
    }
    async execute({ applicationUUID, userUUID, }) {
        const application = await this._businessApplicationRepository.findOne({ applicationUUID });
        assertApplicationFound(application);
        assertApplicationOwner(application, userUUID);
        assertEditable(application.status);
        assertReadyForSubmission(application);
        assertTransition(application.status, ApplicationStatus.SUBMITTED);
        const submittedApplication = await this._businessApplicationRepository.update({ applicationUUID, status: ApplicationStatus.DRAFT }, { status: ApplicationStatus.SUBMITTED, submittedAt: new Date() });
        if (!submittedApplication) {
            throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_EDITABLE, HTTP_STATUS_CODE.CONFLICT);
        }
        this._aiReviewTrigger.trigger(submittedApplication.applicationUUID);
        return mapBusinessApplicationResponse(submittedApplication);
    }
};
SubmitBusinessApplicationUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('IAiReviewTrigger')),
    __metadata("design:paramtypes", [Object, Object])
], SubmitBusinessApplicationUseCase);
export { SubmitBusinessApplicationUseCase };
//# sourceMappingURL=submit_business_application_usecase.js.map