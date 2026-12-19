import { ApplicationDecision, ApplicationStatus } from '../../shared/constants/enum.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../shared/constants/constants.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';
import { ALLOWED_STATUS_TRANSITIONS, assertTransition } from './application_status_policy.js';

export const DECISION_NOTE_MIN_LENGTH = 5;
export const DECISION_NOTE_MAX_LENGTH = 1000;

export const DECISION_TARGET_STATUS: Readonly<Record<ApplicationDecision, ApplicationStatus>> = {
  [ApplicationDecision.APPROVED]: ApplicationStatus.APPROVED,
  [ApplicationDecision.REJECTED]: ApplicationStatus.REJECTED,
};

export const DECIDABLE_STATUSES: readonly ApplicationStatus[] = [
  ApplicationStatus.AI_REVIEWED,
  ApplicationStatus.AI_FAILED,
];

export const isFinalStatus = (status: ApplicationStatus): boolean => ALLOWED_STATUS_TRANSITIONS[status].length === 0;

export const assertDecisionAllowed = (status: ApplicationStatus, decision: ApplicationDecision): ApplicationStatus => {
  if (isFinalStatus(status)) {
    throw new CustomError(ERROR_MESSAGES.DECISION_ALREADY_FINAL, HTTP_STATUS_CODE.CONFLICT);
  }
  if (!DECIDABLE_STATUSES.includes(status)) {
    throw new CustomError(ERROR_MESSAGES.DECISION_NOT_ALLOWED, HTTP_STATUS_CODE.CONFLICT);
  }
  const targetStatus = DECISION_TARGET_STATUS[decision];
  assertTransition(status, targetStatus);
  return targetStatus;
};

export const assertDecisionNote = (decision: ApplicationDecision, note: string | null): void => {
  if (decision === ApplicationDecision.REJECTED && (note ?? '').trim().length < DECISION_NOTE_MIN_LENGTH) {
    throw new CustomError(ERROR_MESSAGES.DECISION_NOTE_REQUIRED, HTTP_STATUS_CODE.BAD_REQUEST);
  }
};
