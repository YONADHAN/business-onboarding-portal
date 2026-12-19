import { AI_REVIEW_ISSUE_CODES, AI_REVIEW_NO_MODEL } from '../../../../shared/constants/constants.js';
import { AiRecommendation, AiReviewFieldName, FieldCheckStatus, RiskLevel, } from '../../../../shared/constants/enum.js';
import { isImageMimeType } from '../../../../shared/utils/document_mime_utils.js';
const RISK_ORDER = {
    [RiskLevel.LOW]: 0,
    [RiskLevel.MEDIUM]: 1,
    [RiskLevel.HIGH]: 2,
};
export const toAiReviewSubmittedFields = (application) => ({
    [AiReviewFieldName.BUSINESS_NAME]: application.businessName,
    [AiReviewFieldName.REGISTRATION_NUMBER]: application.registrationNumber,
    [AiReviewFieldName.REGISTRATION_EXPIRY_DATE]: application.registrationExpiryDate.toISOString().slice(0, 10),
    [AiReviewFieldName.OWNER_NAME]: application.ownerName,
});
export const getDocumentKind = (application) => application.document && isImageMimeType(application.document.mimeType) ? 'image' : 'text';
const buildNotFoundFieldChecks = (application, note) => Object.entries(toAiReviewSubmittedFields(application)).map(([field, submittedValue]) => ({
    field: field,
    submittedValue,
    documentValue: null,
    result: FieldCheckStatus.NOT_FOUND,
    note,
}));
export const buildUnreadableOutcome = (provider, application, issue) => ({
    provider,
    model: AI_REVIEW_NO_MODEL,
    output: {
        recommendation: AiRecommendation.MANUAL_REVIEW,
        riskLevel: issue?.severity ?? RiskLevel.MEDIUM,
        confidence: 0,
        summary: 'The document could not be read automatically, so the AI model was not called. A manual review is required.',
        documentReadable: false,
        fieldChecks: buildNotFoundFieldChecks(application, 'Document not readable.'),
        issues: issue ? [issue] : [],
    },
});
export const buildFailedOutput = (application, precheckIssues, reason) => ({
    recommendation: AiRecommendation.MANUAL_REVIEW,
    riskLevel: RiskLevel.HIGH,
    confidence: 0,
    summary: `The AI review could not be completed (${reason}). A manual review is required.`,
    documentReadable: false,
    fieldChecks: buildNotFoundFieldChecks(application, 'AI review failed.'),
    issues: [
        ...precheckIssues,
        { severity: RiskLevel.HIGH, code: AI_REVIEW_ISSUE_CODES.AI_REVIEW_FAILED, message: reason },
    ],
});
export const mergePrecheckIssues = (output, precheckIssues) => {
    const precheckCodes = new Set(precheckIssues.map((issue) => issue.code));
    const riskLevel = precheckIssues.reduce((level, issue) => (RISK_ORDER[issue.severity] > RISK_ORDER[level] ? issue.severity : level), output.riskLevel);
    const recommendation = riskLevel === RiskLevel.HIGH && output.recommendation === AiRecommendation.LIKELY_APPROVE
        ? AiRecommendation.NEEDS_ATTENTION
        : output.recommendation;
    return {
        ...output,
        riskLevel,
        recommendation,
        issues: [...precheckIssues, ...output.issues.filter((issue) => !precheckCodes.has(issue.code))],
    };
};
//# sourceMappingURL=ai_review_result_helper.js.map