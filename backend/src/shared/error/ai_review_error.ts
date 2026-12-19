import { AI_REVIEW_ERROR_REASONS } from '../constants/constants.js';

export class AiReviewError extends Error {
  public readonly reason: string;

  constructor(reason: string) {
    super(reason);
    this.reason = reason;
    Object.setPrototypeOf(this, AiReviewError.prototype);
  }
}

export const toAiReviewErrorReason = (error: unknown): string =>
  error instanceof AiReviewError ? error.reason : AI_REVIEW_ERROR_REASONS.SERVICE_ERROR;

export const toSafeErrorMessage = (error: unknown): string =>
  error instanceof Error ? error.message.slice(0, 300) : 'Unknown error';
