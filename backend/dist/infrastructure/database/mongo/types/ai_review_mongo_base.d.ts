import type { AiProvider, AiRecommendation, AiReviewFieldName, AiReviewStatus, AiReviewStep, AiReviewStepStatus, FieldCheckStatus, RiskLevel } from '../../../../shared/constants/enum.js';
export interface AiReviewFieldCheckMongoBase {
    field: AiReviewFieldName;
    submittedValue: string;
    documentValue: string | null;
    result: FieldCheckStatus;
    note: string;
}
export interface AiReviewIssueMongoBase {
    severity: RiskLevel;
    code: string;
    message: string;
}
export interface AiReviewStepMongoBase {
    step: AiReviewStep;
    status: AiReviewStepStatus;
    at: Date;
    detail: string;
}
export interface AiReviewMongoBase {
    aiReviewUUID: string;
    applicationUUID: string;
    provider: AiProvider;
    aiModel: string;
    status: AiReviewStatus;
    recommendation: AiRecommendation;
    riskLevel: RiskLevel;
    confidence: number;
    summary: string;
    documentReadable: boolean;
    fieldChecks: AiReviewFieldCheckMongoBase[];
    issues: AiReviewIssueMongoBase[];
    steps: AiReviewStepMongoBase[];
    reviewedAt: Date;
    errorReason: string | null;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=ai_review_mongo_base.d.ts.map