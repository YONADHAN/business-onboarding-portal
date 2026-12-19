import { ApplicationStatus } from '../../shared/constants/enum.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../shared/constants/constants.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';

export const ALLOWED_STATUS_TRANSITIONS: Readonly<Record<ApplicationStatus, readonly ApplicationStatus[]>> = {
  [ApplicationStatus.DRAFT]: [ApplicationStatus.SUBMITTED],
  [ApplicationStatus.SUBMITTED]: [ApplicationStatus.AI_REVIEW_IN_PROGRESS],
  [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: [ApplicationStatus.AI_REVIEWED, ApplicationStatus.AI_FAILED],
  [ApplicationStatus.AI_REVIEWED]: [ApplicationStatus.APPROVED, ApplicationStatus.REJECTED],
  [ApplicationStatus.AI_FAILED]: [
    ApplicationStatus.AI_REVIEW_IN_PROGRESS,
    ApplicationStatus.AI_REVIEWED,
    ApplicationStatus.SUBMITTED,
    ApplicationStatus.APPROVED,
    ApplicationStatus.REJECTED,
  ],
  [ApplicationStatus.APPROVED]: [],
  [ApplicationStatus.REJECTED]: [],
};

export const canTransition = (from: ApplicationStatus, to: ApplicationStatus): boolean =>
  ALLOWED_STATUS_TRANSITIONS[from].includes(to);

export const assertTransition = (from: ApplicationStatus, to: ApplicationStatus): void => {
  if (!canTransition(from, to)) {
    throw new CustomError(
      `${ERROR_MESSAGES.INVALID_STATUS_TRANSITION}: ${from} -> ${to}`,
      HTTP_STATUS_CODE.CONFLICT,
    );
  }
};

export const isEditable = (status: ApplicationStatus): boolean => status === ApplicationStatus.DRAFT;

export const assertEditable = (status: ApplicationStatus): void => {
  if (!isEditable(status)) {
    throw new CustomError(ERROR_MESSAGES.APPLICATION_NOT_EDITABLE, HTTP_STATUS_CODE.CONFLICT);
  }
};

export const getStatusesAllowedToMoveTo = (to: ApplicationStatus): ApplicationStatus[] =>
  Object.values(ApplicationStatus).filter((from) => canTransition(from, to));
