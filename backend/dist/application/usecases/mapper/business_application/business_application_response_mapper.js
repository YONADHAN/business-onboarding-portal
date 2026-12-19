import { getApplicationAiReviewStatus } from '../../../../domain/policies/ai_review_status_policy.js';
export const mapBusinessApplicationResponse = (application) => ({
    applicationUUID: application.applicationUUID,
    businessName: application.businessName,
    registrationNumber: application.registrationNumber,
    registrationExpiryDate: application.registrationExpiryDate.toISOString(),
    ownerName: application.ownerName,
    contactEmail: application.contactEmail,
    document: application.document
        ? {
            url: application.document.url,
            fileName: application.document.fileName,
            mimeType: application.document.mimeType,
        }
        : null,
    status: application.status,
    decision: application.decision,
    decisionNote: application.decisionNote,
    decidedAt: application.decidedAt?.toISOString() ?? null,
    submittedAt: application.submittedAt?.toISOString() ?? null,
    createdAt: application.createdAt?.toISOString() ?? null,
    updatedAt: application.updatedAt?.toISOString() ?? null,
});
export const mapBusinessApplicationDetailResponse = (application) => ({
    ...mapBusinessApplicationResponse(application),
    aiReviewStatus: getApplicationAiReviewStatus(application.status),
});
//# sourceMappingURL=business_application_response_mapper.js.map