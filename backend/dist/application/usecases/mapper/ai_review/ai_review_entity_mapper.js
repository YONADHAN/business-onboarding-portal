export const mapAiReviewResultToEntity = (aiReviewUUID, applicationUUID, result) => ({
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
//# sourceMappingURL=ai_review_entity_mapper.js.map