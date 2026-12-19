import type { IAiReviewEntity } from '../../../../domain/models/ai_review_entity.js';
import type { AiReviewResult } from '../../../validation/ai_review/ai_review_result_schema.js';

export const mapAiReviewResultToEntity = (
  aiReviewUUID: string,
  applicationUUID: string,
  result: AiReviewResult,
): Omit<IAiReviewEntity, '_id' | 'createdAt' | 'updatedAt'> => ({
  aiReviewUUID,
  applicationUUID,
  provider: result.provider,
  model: result.model,
  status: result.status,
  recommendation: result.recommendation,
  riskLevel: result.riskLevel,
  confidence: result.confidence,
  summary: result.summary,
  documentReadable: result.documentReadable,
  fieldChecks: result.fieldChecks,
  issues: result.issues,
  steps: result.steps,
  reviewedAt: result.reviewedAt,
  errorReason: result.errorReason,
});
