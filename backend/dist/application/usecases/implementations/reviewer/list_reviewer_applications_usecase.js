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
import { mapReviewerApplicationListItem } from '../../mapper/reviewer/reviewer_application_mapper.js';
let ListReviewerApplicationsUseCase = class ListReviewerApplicationsUseCase {
    _businessApplicationRepository;
    _aiReviewRepository;
    constructor(_businessApplicationRepository, _aiReviewRepository) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._aiReviewRepository = _aiReviewRepository;
    }
    async execute({ page, limit, status, }) {
        const { data, total } = await this._businessApplicationRepository.findSubmittedForReviewer(page, limit, status);
        const reviews = await this._aiReviewRepository.findLatestByApplicationIds(data.map((application) => application.applicationUUID));
        return {
            items: data.map((application) => mapReviewerApplicationListItem(application, reviews.find((review) => review.applicationUUID === application.applicationUUID) ?? null)),
            total,
            page,
            limit,
        };
    }
};
ListReviewerApplicationsUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('IAiReviewRepository')),
    __metadata("design:paramtypes", [Object, Object])
], ListReviewerApplicationsUseCase);
export { ListReviewerApplicationsUseCase };
//# sourceMappingURL=list_reviewer_applications_usecase.js.map