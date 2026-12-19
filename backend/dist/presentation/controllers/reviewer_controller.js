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
import { ApplicationDecision } from '../../shared/constants/enum.js';
import { getAuthenticatedUser } from '../../shared/utils/request_user.js';
import { decideApplicationValidationSchema } from '../validation/reviewer/decide_application_validation_schema.js';
import { applicationIdParamValidationSchema } from '../validation/business_application/application_id_param_validation_schema.js';
import { listReviewerApplicationsQueryValidationSchema } from '../validation/reviewer/list_reviewer_applications_query_validation_schema.js';
let ReviewerController = class ReviewerController {
    _listReviewerApplicationsUseCase;
    _getReviewerApplicationDetailUseCase;
    _retryAiReviewUseCase;
    _decideApplicationUseCase;
    constructor(_listReviewerApplicationsUseCase, _getReviewerApplicationDetailUseCase, _retryAiReviewUseCase, _decideApplicationUseCase) {
        this._listReviewerApplicationsUseCase = _listReviewerApplicationsUseCase;
        this._getReviewerApplicationDetailUseCase = _getReviewerApplicationDetailUseCase;
        this._retryAiReviewUseCase = _retryAiReviewUseCase;
        this._decideApplicationUseCase = _decideApplicationUseCase;
    }
    async listApplications(req, res) {
        const query = listReviewerApplicationsQueryValidationSchema.parse(req.query);
        const result = await this._listReviewerApplicationsUseCase.execute(query);
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.REVIEWER_APPLICATIONS_FETCHED,
            data: result,
        });
    }
    async getApplicationDetail(req, res) {
        const { id } = applicationIdParamValidationSchema.parse(req.params);
        const application = await this._getReviewerApplicationDetailUseCase.execute({ applicationUUID: id });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.APPLICATION_FETCHED,
            data: application,
        });
    }
    async retryAiReview(req, res) {
        const { id } = applicationIdParamValidationSchema.parse(req.params);
        await this._retryAiReviewUseCase.execute({ applicationUUID: id });
        res.status(HTTP_STATUS_CODE.ACCEPTED).json({
            success: true,
            message: SUCCESS_MESSAGES.AI_REVIEW_RETRY_STARTED,
        });
    }
    async decideApplication(req, res) {
        const { id } = applicationIdParamValidationSchema.parse(req.params);
        const { decision, note } = decideApplicationValidationSchema.parse(req.body ?? {});
        const reviewer = getAuthenticatedUser(req);
        const application = await this._decideApplicationUseCase.execute({
            applicationUUID: id,
            reviewerUUID: reviewer.userUUID,
            reviewerName: reviewer.name,
            decision,
            note,
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: decision === ApplicationDecision.APPROVED
                ? SUCCESS_MESSAGES.APPLICATION_APPROVED
                : SUCCESS_MESSAGES.APPLICATION_REJECTED,
            data: application,
        });
    }
};
ReviewerController = __decorate([
    injectable(),
    __param(0, inject('IListReviewerApplicationsUseCase')),
    __param(1, inject('IGetReviewerApplicationDetailUseCase')),
    __param(2, inject('IRetryAiReviewUseCase')),
    __param(3, inject('IDecideApplicationUseCase')),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], ReviewerController);
export { ReviewerController };
//# sourceMappingURL=reviewer_controller.js.map