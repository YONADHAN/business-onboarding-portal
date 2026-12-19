import type { IApplicationEntity } from '../models/application_entity.js';
import type { IAiReviewIssue } from '../models/ai_review_entity.js';
import { AI_REVIEW_EXPIRY_WARNING_DAYS, AI_REVIEW_ISSUE_CODES } from '../../shared/constants/constants.js';
import { RiskLevel } from '../../shared/constants/enum.js';
import { isSupportedDocumentMimeType } from '../../shared/utils/document_mime_utils.js';

const DAY_MS = 24 * 60 * 60 * 1000;

const checkRegistrationExpiry = (expiryDate: Date, now: Date): IAiReviewIssue | null => {
  const expiresIn = expiryDate.getTime() - now.getTime();
  const formatted = expiryDate.toISOString().slice(0, 10);

  if (expiresIn < 0) {
    return {
      severity: RiskLevel.HIGH,
      code: AI_REVIEW_ISSUE_CODES.REGISTRATION_EXPIRED,
      message: `The registration expired on ${formatted}.`,
    };
  }
  if (expiresIn <= AI_REVIEW_EXPIRY_WARNING_DAYS * DAY_MS) {
    return {
      severity: RiskLevel.MEDIUM,
      code: AI_REVIEW_ISSUE_CODES.REGISTRATION_EXPIRING_SOON,
      message: `The registration expires on ${formatted}, within ${AI_REVIEW_EXPIRY_WARNING_DAYS} days.`,
    };
  }
  return null;
};

const checkDocument = (application: IApplicationEntity): IAiReviewIssue | null => {
  if (!application.document) {
    return {
      severity: RiskLevel.HIGH,
      code: AI_REVIEW_ISSUE_CODES.DOCUMENT_MISSING,
      message: 'No business document was uploaded.',
    };
  }
  if (!isSupportedDocumentMimeType(application.document.mimeType)) {
    return {
      severity: RiskLevel.HIGH,
      code: AI_REVIEW_ISSUE_CODES.UNSUPPORTED_DOCUMENT_TYPE,
      message: `Document type ${application.document.mimeType} is not supported.`,
    };
  }
  return null;
};

export const runAiReviewPrechecks = (application: IApplicationEntity, now: Date): IAiReviewIssue[] =>
  [checkRegistrationExpiry(application.registrationExpiryDate, now), checkDocument(application)].filter(
    (issue): issue is IAiReviewIssue => issue !== null,
  );

export const hasReviewableDocument = (application: IApplicationEntity): boolean =>
  application.document !== null && isSupportedDocumentMimeType(application.document.mimeType);
