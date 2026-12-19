import {
  ApplicationDecision,
  ApplicationStatus,
  type ApplicationDecision as ApplicationDecisionValue,
  type ApplicationStatus as ApplicationStatusValue,
} from '@/contracts/business_application/business_application.response';
import type {
  AiRecommendation,
  AiReviewStepStatus,
  FieldCheckResult,
  RiskLevel,
} from '@/contracts/reviewer/reviewer.response';
import { Role } from '@/types/auth';

export type BadgeTone = 'neutral' | 'info' | 'warning' | 'success' | 'danger' | 'dangerLight';

export interface LabelWithTone {
  label: string;
  tone: BadgeTone;
}

export type StatusAudience = 'business' | 'reviewer';

const REVIEWER_STATUS_LABELS: Record<ApplicationStatusValue, LabelWithTone> = {
  [ApplicationStatus.DRAFT]: { label: 'Draft', tone: 'neutral' },
  [ApplicationStatus.SUBMITTED]: { label: 'Submitted', tone: 'info' },
  [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: { label: 'AI review in progress', tone: 'info' },
  [ApplicationStatus.AI_REVIEWED]: { label: 'AI reviewed', tone: 'warning' },
  [ApplicationStatus.AI_FAILED]: { label: 'AI review failed', tone: 'dangerLight' },
  [ApplicationStatus.APPROVED]: { label: 'Approved', tone: 'success' },
  [ApplicationStatus.REJECTED]: { label: 'Rejected', tone: 'danger' },
};

const BUSINESS_STATUS_LABELS: Record<ApplicationStatusValue, LabelWithTone> = {
  ...REVIEWER_STATUS_LABELS,
  [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: { label: 'Under review', tone: 'info' },
  [ApplicationStatus.AI_REVIEWED]: { label: 'Under review', tone: 'info' },
  [ApplicationStatus.AI_FAILED]: { label: 'Under review', tone: 'info' },
};

export const getStatusLabel = (status: ApplicationStatusValue, audience: StatusAudience = 'reviewer'): LabelWithTone =>
  audience === 'business' ? BUSINESS_STATUS_LABELS[status] : REVIEWER_STATUS_LABELS[status];

export const RISK_LABELS: Record<RiskLevel, LabelWithTone> = {
  LOW: { label: 'Low risk', tone: 'success' },
  MEDIUM: { label: 'Medium risk', tone: 'warning' },
  HIGH: { label: 'High risk', tone: 'danger' },
};

export const SEVERITY_LABELS: Record<RiskLevel, string> = {
  HIGH: 'High severity',
  MEDIUM: 'Medium severity',
  LOW: 'Low severity',
};

export const SEVERITY_ORDER: readonly RiskLevel[] = ['HIGH', 'MEDIUM', 'LOW'];

export const RECOMMENDATION_LABELS: Record<AiRecommendation, LabelWithTone> = {
  LIKELY_APPROVE: { label: 'Likely approve', tone: 'success' },
  NEEDS_ATTENTION: { label: 'Needs attention', tone: 'warning' },
  LIKELY_REJECT: { label: 'Likely reject', tone: 'danger' },
  MANUAL_REVIEW: { label: 'Manual review', tone: 'neutral' },
};

export const FIELD_CHECK_LABELS: Record<FieldCheckResult, string> = {
  MATCH: 'Match',
  MISMATCH: 'Mismatch',
  NOT_FOUND: 'Not found',
};

export const STEP_STATUS_LABELS: Record<AiReviewStepStatus, string> = {
  OK: 'Completed',
  FAILED: 'Failed',
  SKIPPED: 'Skipped',
};

export const DECISION_LABELS: Record<ApplicationDecisionValue, string> = {
  [ApplicationDecision.APPROVED]: 'Approved',
  [ApplicationDecision.REJECTED]: 'Rejected',
};

export const ROLE_LABELS: Record<Role, string> = {
  [Role.BUSINESS]: 'Business user',
  [Role.REVIEWER]: 'Reviewer',
};

const FIELD_NAME_LABELS: Record<string, string> = {
  businessName: 'Business name',
  registrationNumber: 'Registration number',
  registrationExpiryDate: 'Registration expiry date',
  ownerName: 'Owner name',
  contactEmail: 'Contact email',
};

export const toSentenceCase = (value: string): string =>
  value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/^\w/, (char) => char.toUpperCase());

export const getFieldLabel = (field: string): string => FIELD_NAME_LABELS[field] ?? toSentenceCase(field);
