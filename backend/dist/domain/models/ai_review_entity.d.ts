import type { AiProvider, AiRecommendation, AiReviewFieldName, AiReviewStatus, AiReviewStep, AiReviewStepStatus, FieldCheckStatus, RiskLevel } from '../../shared/constants/enum.js';
export interface IAiReviewFieldCheck {
    field: AiReviewFieldName;
    submittedValue: string;
    documentValue: string | null;
    result: FieldCheckStatus;
    note: string;
}
export interface IAiReviewIssue {
    severity: RiskLevel;
    code: string;
    message: string;
}
export interface IAiReviewStep {
    step: AiReviewStep;
    status: AiReviewStepStatus;
    at: Date;
    detail: string;
}
export interface IAiReviewEntity {
    _id?: string;
    aiReviewUUID: string;
    applicationUUID: string;
    provider: AiProvider;
    model: string;
    status: AiReviewStatus;
    recommendation: AiRecommendation;
    riskLevel: RiskLevel;
    confidence: number;
    summary: string;
    documentReadable: boolean;
    fieldChecks: IAiReviewFieldCheck[];
    issues: IAiReviewIssue[];
    steps: IAiReviewStep[];
    reviewedAt: Date;
    errorReason: string | null;
    createdAt?: Date;
    updatedAt?: Date;
}
//# sourceMappingURL=ai_review_entity.d.ts.map