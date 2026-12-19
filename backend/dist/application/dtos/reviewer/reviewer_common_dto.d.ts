import type { AiProvider, AiRecommendation, AiReviewFieldName, AiReviewStatus, AiReviewStep, AiReviewStepStatus, ApplicationStatus, FieldCheckStatus, RiskLevel } from '../../../shared/constants/enum.js';
import type { BusinessApplicationDetailResponseDTO } from '../business_application/business_application_common_dto.js';
export interface AiReviewSummaryDTO {
    aiReviewUUID: string;
    status: AiReviewStatus;
    recommendation: AiRecommendation;
    riskLevel: RiskLevel;
    confidence: number;
    provider: AiProvider;
    reviewedAt: string;
}
export interface AiReviewResponseDTO extends AiReviewSummaryDTO {
    model: string;
    summary: string;
    documentReadable: boolean;
    fieldChecks: {
        field: AiReviewFieldName;
        submittedValue: string;
        documentValue: string | null;
        result: FieldCheckStatus;
        note: string;
    }[];
    issues: {
        severity: RiskLevel;
        code: string;
        message: string;
    }[];
    steps: {
        step: AiReviewStep;
        status: AiReviewStepStatus;
        at: string;
        detail: string;
    }[];
    errorReason: string | null;
}
export interface ReviewerApplicationListItemDTO {
    applicationUUID: string;
    businessName: string;
    registrationNumber: string;
    ownerName: string;
    contactEmail: string;
    status: ApplicationStatus;
    submittedAt: string | null;
    aiReview: AiReviewSummaryDTO | null;
}
export interface ReviewerApplicationDetailDTO extends BusinessApplicationDetailResponseDTO {
    decidedBy: string | null;
    decidedByName: string | null;
    aiReview: AiReviewResponseDTO | null;
}
//# sourceMappingURL=reviewer_common_dto.d.ts.map