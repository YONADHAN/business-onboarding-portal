import { injectable } from 'tsyringe';
import type { HydratedDocument } from 'mongoose';
import { BaseRepository } from '../base_repository.js';
import { AiReviewModel, type IAiReviewModel } from '../../database/mongo/models/ai_review_model.js';
import type { IAiReviewEntity } from '../../../domain/models/ai_review_entity.js';
import type { IAiReviewRepository } from '../../../domain/repositories/ai_review/ai_review_repository.interface.js';

@injectable()
export class AiReviewRepository extends BaseRepository<IAiReviewModel, IAiReviewEntity> implements IAiReviewRepository {
  constructor() {
    super(AiReviewModel);
  }

  protected toEntity(model: HydratedDocument<IAiReviewModel>): IAiReviewEntity {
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

  protected toModel(entity: Partial<IAiReviewEntity>): Partial<IAiReviewModel> {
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

  async findAiReviewByApplicationId(applicationUUID: string): Promise<IAiReviewEntity | null> {
    const result = await this.model.findOne({ applicationUUID }).sort({ createdAt: -1 }).exec();
    return result ? this.toEntity(result) : null;
  }

  async findLatestByApplicationIds(applicationUUIDs: string[]): Promise<IAiReviewEntity[]> {
    if (applicationUUIDs.length === 0) {
      return [];
    }
    const results = await this.model
      .find({ applicationUUID: { $in: applicationUUIDs } })
      .sort({ createdAt: -1 })
      .exec();
    const latest = new Map<string, IAiReviewEntity>();
    this.toEntityList(results).forEach((review) => {
      if (!latest.has(review.applicationUUID)) {
        latest.set(review.applicationUUID, review);
      }
    });
    return [...latest.values()];
  }
}
