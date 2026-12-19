import { AI_REVIEW_ERROR_REASONS } from '../constants/constants.js';
export class AiReviewError extends Error {
    reason;
    constructor(reason) {
        super(reason);
        this.reason = reason;
        Object.setPrototypeOf(this, AiReviewError.prototype);
    }
}
export const toAiReviewErrorReason = (error) => error instanceof AiReviewError ? error.reason : AI_REVIEW_ERROR_REASONS.SERVICE_ERROR;
export const toSafeErrorMessage = (error) => error instanceof Error ? error.message.slice(0, 300) : 'Unknown error';
//# sourceMappingURL=ai_review_error.js.map