import type { IApplicationEntity } from '../../../../domain/models/application_entity.js';
import type { IAiReviewEntity } from '../../../../domain/models/ai_review_entity.js';
import type {
  AiReviewResponseDTO,
  AiReviewSummaryDTO,
  ReviewerApplicationDetailDTO,
  ReviewerApplicationListItemDTO,
} from '../../../dtos/reviewer/reviewer_common_dto.js';
import { mapBusinessApplicationDetailResponse } from '../business_application/business_application_response_mapper.js';

export const mapAiReviewSummary = (review: IAiReviewEntity): AiReviewSummaryDTO => ({
  aiReviewUUID: review.aiReviewUUID,
  status: review.status,
  recommendation: review.recommendation,
  riskLevel: review.riskLevel,
  confidence: review.confidence,
  provider: review.provider,
  reviewedAt: review.reviewedAt.toISOString(),
});

export const mapAiReviewResponse = (review: IAiReviewEntity): AiReviewResponseDTO => ({
  ...mapAiReviewSummary(review),
  model: review.model,
  summary: review.summary,
  documentReadable: review.documentReadable,
  fieldChecks: review.fieldChecks.map((check) => ({ ...check })),
  issues: review.issues.map((issue) => ({ ...issue })),
  steps: review.steps.map((step) => ({ ...step, at: step.at.toISOString() })),
  errorReason: review.errorReason,
});

export const mapReviewerApplicationListItem = (
  application: IApplicationEntity,
  review: IAiReviewEntity | null,
): ReviewerApplicationListItemDTO => ({
  applicationUUID: application.applicationUUID,
  businessName: application.businessName,
  registrationNumber: application.registrationNumber,
  ownerName: application.ownerName,
  contactEmail: application.contactEmail,
  status: application.status,
  submittedAt: application.submittedAt?.toISOString() ?? null,
  aiReview: review ? mapAiReviewSummary(review) : null,
});

export const mapReviewerApplicationDetail = (
  application: IApplicationEntity,
  review: IAiReviewEntity | null,
): ReviewerApplicationDetailDTO => ({
  ...mapBusinessApplicationDetailResponse(application),
  decidedBy: application.decidedBy,
  decidedByName: application.decidedByName,
  aiReview: review ? mapAiReviewResponse(review) : null,
});
