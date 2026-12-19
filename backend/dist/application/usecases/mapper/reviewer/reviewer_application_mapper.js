import { mapBusinessApplicationDetailResponse } from '../business_application/business_application_response_mapper.js';
export const mapAiReviewSummary = (review) => ({
    aiReviewUUID: review.aiReviewUUID,
    status: review.status,
    recommendation: review.recommendation,
    riskLevel: review.riskLevel,
    confidence: review.confidence,
    provider: review.provider,
    reviewedAt: review.reviewedAt.toISOString(),
});
export const mapAiReviewResponse = (review) => ({
    ...mapAiReviewSummary(review),
    model: review.model,
    summary: review.summary,
    documentReadable: review.documentReadable,
    fieldChecks: review.fieldChecks.map((check) => ({ ...check })),
    issues: review.issues.map((issue) => ({ ...issue })),
    steps: review.steps.map((step) => ({ ...step, at: step.at.toISOString() })),
    errorReason: review.errorReason,
});
export const mapReviewerApplicationListItem = (application, review) => ({
    applicationUUID: application.applicationUUID,
    businessName: application.businessName,
    registrationNumber: application.registrationNumber,
    ownerName: application.ownerName,
    contactEmail: application.contactEmail,
    status: application.status,
    submittedAt: application.submittedAt?.toISOString() ?? null,
    aiReview: review ? mapAiReviewSummary(review) : null,
});
export const mapReviewerApplicationDetail = (application, review) => ({
    ...mapBusinessApplicationDetailResponse(application),
    decidedBy: application.decidedBy,
    decidedByName: application.decidedByName,
    aiReview: review ? mapAiReviewResponse(review) : null,
});
//# sourceMappingURL=reviewer_application_mapper.js.map