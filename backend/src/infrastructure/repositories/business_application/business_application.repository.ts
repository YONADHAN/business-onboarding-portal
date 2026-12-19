import { injectable } from 'tsyringe';
import type { HydratedDocument } from 'mongoose';
import { BaseRepository } from '../base_repository.js';
import {
  BusinessApplicationModel,
  type IBusinessApplicationModel,
} from '../../database/mongo/models/business_application_model.js';
import type { IApplicationEntity } from '../../../domain/models/application_entity.js';
import { ApplicationStatus } from '../../../shared/constants/enum.js';
import type { IBusinessApplicationRepository } from '../../../domain/repositories/business_application/business_application_repository.interface.js';

@injectable()
export class BusinessApplicationRepository
  extends BaseRepository<IBusinessApplicationModel, IApplicationEntity>
  implements IBusinessApplicationRepository
{
  constructor() {
    super(BusinessApplicationModel);
  }

  protected toEntity(model: HydratedDocument<IBusinessApplicationModel>): IApplicationEntity {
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

  protected toModel(entity: Partial<IApplicationEntity>): Partial<IBusinessApplicationModel> {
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

  async findLatestByUserUUID(userUUID: string): Promise<IApplicationEntity | null> {
    const result = await this.model.findOne({ userUUID }).sort({ createdAt: -1 }).exec();
    return result ? this.toEntity(result) : null;
  }

  async claimForAiReview(
    applicationUUID: string,
    claimableStatuses: ApplicationStatus[],
    staleClaimBefore: Date,
  ): Promise<IApplicationEntity | null> {
    const result = await this.model
      .findOneAndUpdate(
        {
          applicationUUID,
          $or: [
            { status: { $in: claimableStatuses } },
            { status: ApplicationStatus.AI_REVIEW_IN_PROGRESS, updatedAt: { $lt: staleClaimBefore } },
          ],
        },
        { $set: { status: ApplicationStatus.AI_REVIEW_IN_PROGRESS } },
        { returnDocument: 'after' },
      )
      .exec();
    return result ? this.toEntity(result) : null;
  }

  async findPendingAiReviews(limit: number, staleClaimBefore: Date): Promise<IApplicationEntity[]> {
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

  async findSubmittedForReviewer(
    page: number,
    limit: number,
    status: ApplicationStatus | null,
  ): Promise<{ data: IApplicationEntity[]; total: number }> {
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
}
