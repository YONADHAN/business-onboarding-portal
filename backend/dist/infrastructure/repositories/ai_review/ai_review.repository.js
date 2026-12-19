var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { injectable } from 'tsyringe';
import { BaseRepository } from '../base_repository.js';
import { AiReviewModel } from '../../database/mongo/models/ai_review_model.js';
let AiReviewRepository = class AiReviewRepository extends BaseRepository {
    constructor() {
        super(AiReviewModel);
    }
    toEntity(model) {
        return {
            _id: model._id.toString(),
            aiReviewUUID: model.aiReviewUUID,
            applicationUUID: model.applicationUUID,
            provider: model.provider,
            model: model.aiModel,
            status: model.status,
            recommendation: model.recommendation,
            riskLevel: model.riskLevel,
            confidence: model.confidence,
            summary: model.summary,
            documentReadable: model.documentReadable,
            fieldChecks: model.fieldChecks.map((check) => ({
                field: check.field,
                submittedValue: check.submittedValue,
                documentValue: check.documentValue,
                result: check.result,
                note: check.note,
            })),
            issues: model.issues.map((issue) => ({
                severity: issue.severity,
                code: issue.code,
                message: issue.message,
            })),
            steps: model.steps.map((step) => ({
                step: step.step,
                status: step.status,
                at: step.at,
                detail: step.detail,
            })),
            reviewedAt: model.reviewedAt,
            errorReason: model.errorReason,
            createdAt: model.createdAt,
            updatedAt: model.updatedAt,
        };
    }
    toModel(entity) {
        return {
            ...(entity.aiReviewUUID !== undefined && { aiReviewUUID: entity.aiReviewUUID }),
            ...(entity.applicationUUID !== undefined && { applicationUUID: entity.applicationUUID }),
            ...(entity.provider !== undefined && { provider: entity.provider }),
            ...(entity.model !== undefined && { aiModel: entity.model }),
            ...(entity.status !== undefined && { status: entity.status }),
            ...(entity.recommendation !== undefined && { recommendation: entity.recommendation }),
            ...(entity.riskLevel !== undefined && { riskLevel: entity.riskLevel }),
            ...(entity.confidence !== undefined && { confidence: entity.confidence }),
            ...(entity.summary !== undefined && { summary: entity.summary }),
            ...(entity.documentReadable !== undefined && { documentReadable: entity.documentReadable }),
            ...(entity.fieldChecks !== undefined && { fieldChecks: entity.fieldChecks }),
            ...(entity.issues !== undefined && { issues: entity.issues }),
            ...(entity.steps !== undefined && { steps: entity.steps }),
            ...(entity.reviewedAt !== undefined && { reviewedAt: entity.reviewedAt }),
            ...(entity.errorReason !== undefined && { errorReason: entity.errorReason }),
        };
    }
    async findAiReviewByApplicationId(applicationUUID) {
        const result = await this.model.findOne({ applicationUUID }).sort({ createdAt: -1 }).exec();
        return result ? this.toEntity(result) : null;
    }
    async findLatestByApplicationIds(applicationUUIDs) {
        if (applicationUUIDs.length === 0) {
            return [];
        }
        const results = await this.model
            .find({ applicationUUID: { $in: applicationUUIDs } })
            .sort({ createdAt: -1 })
            .exec();
        const latest = new Map();
        this.toEntityList(results).forEach((review) => {
            if (!latest.has(review.applicationUUID)) {
                latest.set(review.applicationUUID, review);
            }
        });
        return [...latest.values()];
    }
};
AiReviewRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], AiReviewRepository);
export { AiReviewRepository };
//# sourceMappingURL=ai_review.repository.js.map