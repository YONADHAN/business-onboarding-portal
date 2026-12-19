import {
  ApplicationStatus,
  type ApplicationStatus as ApplicationStatusValue,
} from '@/contracts/business_application/business_application.response';

const AI_PENDING_STATUSES: readonly ApplicationStatusValue[] = [
  ApplicationStatus.SUBMITTED,
  ApplicationStatus.AI_REVIEW_IN_PROGRESS,
];

const AI_RETRYABLE_STATUSES: readonly ApplicationStatusValue[] = [
  ApplicationStatus.SUBMITTED,
  ApplicationStatus.AI_FAILED,
];

const DECIDABLE_STATUSES: readonly ApplicationStatusValue[] = [
  ApplicationStatus.AI_REVIEWED,
  ApplicationStatus.AI_FAILED,
];

export const REVIEWER_STATUS_FILTERS: readonly ApplicationStatusValue[] = Object.values(ApplicationStatus).filter(
  (status) => status !== ApplicationStatus.DRAFT,
);

export const REVIEWER_POLL_INTERVAL_MS = 5000;
export const REVIEWER_PAGE_SIZE = 20;

export const isAiReviewPending = (status: ApplicationStatusValue | undefined): boolean =>
  status !== undefined && AI_PENDING_STATUSES.includes(status);

export const canDecide = (status: ApplicationStatusValue): boolean => DECIDABLE_STATUSES.includes(status);

export const parseStatusFilter = (value: string): ApplicationStatusValue | null =>
  REVIEWER_STATUS_FILTERS.find((status) => status === value) ?? null;

export const canRetryAiReview = (status: ApplicationStatusValue): boolean => AI_RETRYABLE_STATUSES.includes(status);

export const formatConfidence = (confidence: number): string => `${Math.round(confidence * 100)}%`;

export const formatDateTime = (value: string | null): string =>
  value ? new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '-';
