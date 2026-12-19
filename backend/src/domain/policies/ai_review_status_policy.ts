import { ApplicationAiReviewStatus, ApplicationStatus } from '../../shared/constants/enum.js';

const AI_REVIEW_STATUS_BY_APPLICATION_STATUS: Readonly<Record<ApplicationStatus, ApplicationAiReviewStatus>> = {
  [ApplicationStatus.DRAFT]: ApplicationAiReviewStatus.NOT_STARTED,
  [ApplicationStatus.SUBMITTED]: ApplicationAiReviewStatus.PENDING,
  [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: ApplicationAiReviewStatus.IN_PROGRESS,
  [ApplicationStatus.AI_REVIEWED]: ApplicationAiReviewStatus.COMPLETED,
  [ApplicationStatus.AI_FAILED]: ApplicationAiReviewStatus.FAILED,
  [ApplicationStatus.APPROVED]: ApplicationAiReviewStatus.COMPLETED,
  [ApplicationStatus.REJECTED]: ApplicationAiReviewStatus.COMPLETED,
};

export const getApplicationAiReviewStatus = (status: ApplicationStatus): ApplicationAiReviewStatus =>
  AI_REVIEW_STATUS_BY_APPLICATION_STATUS[status];
