import type { ApiResponse } from '@/types/api';

export const ApplicationStatus = {
  DRAFT: 'draft',
  SUBMITTED: 'submitted',
  AI_REVIEW_IN_PROGRESS: 'ai_review_in_progress',
  AI_REVIEWED: 'ai_reviewed',
  AI_FAILED: 'ai_failed',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;

export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus];

export const ApplicationDecision = {
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
} as const;

export type ApplicationDecision = (typeof ApplicationDecision)[keyof typeof ApplicationDecision];

export type ApplicationAiReviewStatus = 'NOT_STARTED' | 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';

export interface BusinessApplicationDocument {
  url: string;
  fileName: string;
  mimeType: string;
}

export interface BusinessApplication {
  applicationUUID: string;
  businessName: string;
  registrationNumber: string;
  registrationExpiryDate: string;
  ownerName: string;
  contactEmail: string;
  document: BusinessApplicationDocument | null;
  status: ApplicationStatus;
  decision: ApplicationDecision | null;
  decisionNote: string | null;
  decidedAt: string | null;
  submittedAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  aiReviewStatus?: ApplicationAiReviewStatus;
}

export type BusinessApplicationResponse = ApiResponse<BusinessApplication>;
export type MyBusinessApplicationResponse = ApiResponse<BusinessApplication | null>;
