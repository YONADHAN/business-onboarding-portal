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
import { assertTransition } from '../../../../domain/policies/application_status_policy.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../../shared/constants/constants.js';
import { ApplicationStatus } from '../../../../shared/constants/enum.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
let RetryAiReviewUseCase = class RetryAiReviewUseCase {
    _businessApplicationRepository;
    _aiReviewTrigger;
    constructor(_businessApplicationRepository, _aiReviewTrigger) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._aiReviewTrigger = _aiReviewTrigger;
    }
    async execute({ applicationUUID }) {
        const application = await this._businessApplicationRepository.findOne({ applicationUUID });
        assertApplicationFound(application);
        if (application.status === ApplicationStatus.AI_FAILED) {
            assertTransition(application.status, ApplicationStatus.SUBMITTED);
            const resubmitted = await this._businessApplicationRepository.update({ applicationUUID, status: ApplicationStatus.AI_FAILED }, { status: ApplicationStatus.SUBMITTED });
            if (!resubmitted) {
                throw new CustomError(ERROR_MESSAGES.DECISION_CONFLICT, HTTP_STATUS_CODE.CONFLICT);
            }
        }
        else if (application.status !== ApplicationStatus.SUBMITTED) {
            throw new CustomError(ERROR_MESSAGES.AI_REVIEW_RETRY_NOT_ALLOWED, HTTP_STATUS_CODE.CONFLICT);
        }
        this._aiReviewTrigger.trigger(applicationUUID);
    }
};
RetryAiReviewUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('IAiReviewTrigger')),
    __metadata("design:paramtypes", [Object, Object])
], RetryAiReviewUseCase);
export { RetryAiReviewUseCase };
//# sourceMappingURL=retry_ai_review_usecase.js.map