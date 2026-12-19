import type { IApplicationEntity } from '../../../../domain/models/application_entity.js';
import type { IAiReviewIssue } from '../../../../domain/models/ai_review_entity.js';
import type {
  AiReviewDocumentKind,
  AiReviewSubmittedFields,
} from '../../../../domain/services/ai_review_provider.interface.js';
import { AI_REVIEW_ISSUE_CODES, AI_REVIEW_NO_MODEL } from '../../../../shared/constants/constants.js';
import {
  AiRecommendation,
  AiReviewFieldName,
  FieldCheckStatus,
  RiskLevel,
  type AiProvider,
} from '../../../../shared/constants/enum.js';
import { isImageMimeType } from '../../../../shared/utils/document_mime_utils.js';
import type { AiReviewOutcomeDTO } from '../../../dtos/ai_review/review_business_application_usecase_dto.js';
import type { AiReviewModelOutput } from '../../../validation/ai_review/ai_review_result_schema.js';

const RISK_ORDER: Readonly<Record<RiskLevel, number>> = {
  [RiskLevel.LOW]: 0,
  [RiskLevel.MEDIUM]: 1,
  [RiskLevel.HIGH]: 2,
};

export const toAiReviewSubmittedFields = (application: IApplicationEntity): AiReviewSubmittedFields => ({
  [AiReviewFieldName.BUSINESS_NAME]: application.businessName,
  [AiReviewFieldName.REGISTRATION_NUMBER]: application.registrationNumber,
  [AiReviewFieldName.REGISTRATION_EXPIRY_DATE]: application.registrationExpiryDate.toISOString().slice(0, 10),
  [AiReviewFieldName.OWNER_NAME]: application.ownerName,
});

export const getDocumentKind = (application: IApplicationEntity): AiReviewDocumentKind =>
  application.document && isImageMimeType(application.document.mimeType) ? 'image' : 'text';

const buildNotFoundFieldChecks = (application: IApplicationEntity, note: string): AiReviewModelOutput['fieldChecks'] =>
  Object.entries(toAiReviewSubmittedFields(application)).map(([field, submittedValue]) => ({
    field: field as AiReviewFieldName,
    submittedValue,
    documentValue: null,
    result: FieldCheckStatus.NOT_FOUND,
    note,
  }));

export const buildUnreadableOutcome = (
  provider: AiProvider,
  application: IApplicationEntity,
  issue: IAiReviewIssue | null,
): AiReviewOutcomeDTO => ({
  provider,
  model: AI_REVIEW_NO_MODEL,
  output: {
    recommendation: AiRecommendation.MANUAL_REVIEW,
    riskLevel: issue?.severity ?? RiskLevel.MEDIUM,
    confidence: 0,
    summary: 'The document could not be read automatically, so the AI model was not called. A manual review is required.',
    documentReadable: false,
    fieldChecks: buildNotFoundFieldChecks(application, 'Document not readable.'),
    issues: issue ? [issue] : [],
  },
});

export const buildFailedOutput = (
  application: IApplicationEntity,
  precheckIssues: IAiReviewIssue[],
  reason: string,
): AiReviewModelOutput => ({
  recommendation: AiRecommendation.MANUAL_REVIEW,
  riskLevel: RiskLevel.HIGH,
  confidence: 0,
  summary: `The AI review could not be completed (${reason}). A manual review is required.`,
  documentReadable: false,
  fieldChecks: buildNotFoundFieldChecks(application, 'AI review failed.'),
  issues: [
    ...precheckIssues,
    { severity: RiskLevel.HIGH, code: AI_REVIEW_ISSUE_CODES.AI_REVIEW_FAILED, message: reason },
  ],
});

export const mergePrecheckIssues = (
  output: AiReviewModelOutput,
  precheckIssues: IAiReviewIssue[],
): AiReviewModelOutput => {
  const precheckCodes = new Set(precheckIssues.map((issue) => issue.code));
  const riskLevel = precheckIssues.reduce<RiskLevel>(
    (level, issue) => (RISK_ORDER[issue.severity] > RISK_ORDER[level] ? issue.severity : level),
    output.riskLevel,
  );
  const recommendation =
    riskLevel === RiskLevel.HIGH && output.recommendation === AiRecommendation.LIKELY_APPROVE
      ? AiRecommendation.NEEDS_ATTENTION
      : output.recommendation;

  return {
    ...output,
    riskLevel,
    recommendation,
    issues: [...precheckIssues, ...output.issues.filter((issue) => !precheckCodes.has(issue.code))],
  };
};
