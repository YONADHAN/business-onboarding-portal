import type { IApplicationEntity } from '../models/application_entity.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../shared/constants/constants.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';

const REQUIRED_TEXT_FIELDS = [
  'businessName',
  'registrationNumber',
  'ownerName',
  'contactEmail',
] as const;

export const assertReadyForSubmission = (application: IApplicationEntity): void => {
  const hasMissingText = REQUIRED_TEXT_FIELDS.some((field) => !application[field]?.trim());
  const hasValidExpiry = application.registrationExpiryDate instanceof Date
    && !Number.isNaN(application.registrationExpiryDate.getTime());

  if (hasMissingText || !hasValidExpiry) {
    throw new CustomError(ERROR_MESSAGES.APPLICATION_INCOMPLETE, HTTP_STATUS_CODE.BAD_REQUEST);
  }

  if (!application.document) {
    throw new CustomError(ERROR_MESSAGES.APPLICATION_DOCUMENT_REQUIRED, HTTP_STATUS_CODE.BAD_REQUEST);
  }
};
