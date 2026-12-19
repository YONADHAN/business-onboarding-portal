import { AI_REVIEW_ISSUE_CODES, AI_REVIEW_MOCK_MODEL } from '../../shared/constants/constants.js';
import { AiProvider, AiRecommendation, AiReviewFieldName, FieldCheckStatus, RiskLevel, } from '../../shared/constants/enum.js';
const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
export class MockAiReviewProvider {
    name = AiProvider.MOCK;
    modelFor(_kind) {
        return AI_REVIEW_MOCK_MODEL;
    }
    async review(input) {
        const expiryDate = input.fields[AiReviewFieldName.REGISTRATION_EXPIRY_DATE];
        const isExpired = Date.parse(expiryDate) < Date.parse(input.today);
        const documentText = input.document.kind === 'text' ? normalize(input.document.text) : null;
        const fieldChecks = Object.values(AiReviewFieldName).map((field) => {
            const submittedValue = input.fields[field];
            const isFound = documentText !== null && documentText.includes(normalize(submittedValue));
            return {
                field,
                submittedValue,
                documentValue: isFound ? submittedValue : null,
                result: isFound ? FieldCheckStatus.MATCH : FieldCheckStatus.NOT_FOUND,
                note: documentText === null
                    ? 'Mock mode does not read images.'
                    : isFound
                        ? 'Found in the document text (mock rule).'
                        : 'Not found in the document text (mock rule).',
            };
        });
        return {
            recommendation: isExpired ? AiRecommendation.LIKELY_REJECT : AiRecommendation.LIKELY_APPROVE,
            riskLevel: isExpired ? RiskLevel.HIGH : RiskLevel.LOW,
            confidence: 0.5,
            summary: isExpired
                ? '[MOCK] Deterministic review without an LLM. The registration date has passed.'
                : '[MOCK] Deterministic review without an LLM. No blocking issues found by the mock rules.',
            documentReadable: true,
            fieldChecks,
            issues: isExpired
                ? [
                    {
                        severity: RiskLevel.HIGH,
                        code: AI_REVIEW_ISSUE_CODES.REGISTRATION_EXPIRED,
                        message: `The registration expired on ${expiryDate}.`,
                    },
                ]
                : [],
        };
    }
}
//# sourceMappingURL=mock_ai_review_provider.js.map