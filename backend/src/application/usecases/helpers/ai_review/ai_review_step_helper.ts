import type { IAiReviewStep } from '../../../../domain/models/ai_review_entity.js';
import type { AiReviewStep, AiReviewStepStatus } from '../../../../shared/constants/enum.js';

export const createAiReviewStep = (
  step: AiReviewStep,
  status: AiReviewStepStatus,
  detail: string,
): IAiReviewStep => ({
  step,
  status,
  at: new Date(),
  detail,
});
