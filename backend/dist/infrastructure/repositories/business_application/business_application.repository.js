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
import { BusinessApplicationModel, } from '../../database/mongo/models/business_application_model.js';
import { ApplicationStatus } from '../../../shared/constants/enum.js';
let BusinessApplicationRepository = class BusinessApplicationRepository extends BaseRepository {
    constructor() {
        super(BusinessApplicationModel);
    }
    toEntity(model) {
        return {
            _id: model._id.toString(),
            applicationUUID: model.applicationUUID,
            userUUID: model.userUUID,
            businessName: model.businessName,
            registrationNumber: model.registrationNumber,
            registrationExpiryDate: model.registrationExpiryDate,
            ownerName: model.ownerName,
            contactEmail: model.contactEmail,
            document: model.document
                ? {
                    url: model.document.url,
                    publicId: model.document.publicId,
                    resourceType: model.document.resourceType,
                    fileName: model.document.fileName,
                    mimeType: model.document.mimeType,
                }
                : null,
            status: model.status,
            decision: model.decision,
            decisionNote: model.decisionNote,
            decidedBy: model.decidedBy,
            decidedByName: model.decidedByName,
            decidedAt: model.decidedAt,
            submittedAt: model.submittedAt,
            createdAt: model.createdAt,
            updatedAt: model.updatedAt,
        };
    }
    toModel(entity) {
        return {
            ...(entity.applicationUUID !== undefined && { applicationUUID: entity.applicationUUID }),
            ...(entity.userUUID !== undefined && { userUUID: entity.userUUID }),
            ...(entity.businessName !== undefined && { businessName: entity.businessName }),
            ...(entity.registrationNumber !== undefined && { registrationNumber: entity.registrationNumber }),
            ...(entity.registrationExpiryDate !== undefined && {
                registrationExpiryDate: entity.registrationExpiryDate,
            }),
            ...(entity.ownerName !== undefined && { ownerName: entity.ownerName }),
            ...(entity.contactEmail !== undefined && { contactEmail: entity.contactEmail }),
            ...(entity.document !== undefined && { document: entity.document }),
            ...(entity.status !== undefined && { status: entity.status }),
            ...(entity.decision !== undefined && { decision: entity.decision }),
            ...(entity.decisionNote !== undefined && { decisionNote: entity.decisionNote }),
            ...(entity.decidedBy !== undefined && { decidedBy: entity.decidedBy }),
            ...(entity.decidedByName !== undefined && { decidedByName: entity.decidedByName }),
            ...(entity.decidedAt !== undefined && { decidedAt: entity.decidedAt }),
            ...(entity.submittedAt !== undefined && { submittedAt: entity.submittedAt }),
        };
    }
    async findLatestByUserUUID(userUUID) {
        const result = await this.model.findOne({ userUUID }).sort({ createdAt: -1 }).exec();
        return result ? this.toEntity(result) : null;
    }
    async claimForAiReview(applicationUUID, claimableStatuses, staleClaimBefore) {
        const result = await this.model
            .findOneAndUpdate({
            applicationUUID,
            $or: [
                { status: { $in: claimableStatuses } },
                { status: ApplicationStatus.AI_REVIEW_IN_PROGRESS, updatedAt: { $lt: staleClaimBefore } },
            ],
        }, { $set: { status: ApplicationStatus.AI_REVIEW_IN_PROGRESS } }, { returnDocument: 'after' })
            .exec();
        return result ? this.toEntity(result) : null;
    }
    async findPendingAiReviews(limit, staleClaimBefore) {
        const results = await this.model
            .find({
            $or: [
                { status: ApplicationStatus.SUBMITTED },
                { status: ApplicationStatus.AI_REVIEW_IN_PROGRESS, updatedAt: { $lt: staleClaimBefore } },
            ],
        })
            .sort({ submittedAt: 1 })
            .limit(limit)
            .exec();
        return this.toEntityList(results);
    }
    async findSubmittedForReviewer(page, limit, status) {
        const filter = status ? { status } : { status: { $ne: ApplicationStatus.DRAFT } };
        const [results, total] = await Promise.all([
            this.model
                .find(filter)
                .sort({ submittedAt: -1, createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .exec(),
            this.model.countDocuments(filter).exec(),
        ]);
        return { data: this.toEntityList(results), total };
    }
};
BusinessApplicationRepository = __decorate([
    injectable(),
    __metadata("design:paramtypes", [])
], BusinessApplicationRepository);
export { BusinessApplicationRepository };
//# sourceMappingURL=business_application.repository.js.map