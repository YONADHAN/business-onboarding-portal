import type { ApiMessageResponse, ApiResponse } from '@/types/api';
import type {
  ApplicationStatus,
  BusinessApplication,
} from '@/contracts/business_application/business_application.response';

export type AiReviewStatus = 'COMPLETED' | 'FAILED';
export type AiRecommendation = 'LIKELY_APPROVE' | 'NEEDS_ATTENTION' | 'LIKELY_REJECT' | 'MANUAL_REVIEW';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';
export type FieldCheckResult = 'MATCH' | 'MISMATCH' | 'NOT_FOUND';
export type AiReviewStepStatus = 'OK' | 'FAILED' | 'SKIPPED';

export interface AiReviewSummary {
  aiReviewUUID: string;
  status: AiReviewStatus;
  recommendation: AiRecommendation;
  riskLevel: RiskLevel;
  confidence: number;
  provider: 'GROQ' | 'MOCK';
  reviewedAt: string;
}

export interface AiReviewFieldCheck {
  field: string;
  submittedValue: string;
  documentValue: string | null;
  result: FieldCheckResult;
  note: string;
}

export interface AiReviewIssue {
  severity: RiskLevel;
  code: string;
  message: string;
}

export interface AiReviewStep {
  step: string;
  status: AiReviewStepStatus;
  at: string;
  detail: string;
}

export interface AiReview extends AiReviewSummary {
  model: string;
  summary: string;
  documentReadable: boolean;
  fieldChecks: AiReviewFieldCheck[];
  issues: AiReviewIssue[];
  steps: AiReviewStep[];
  errorReason: string | null;
}

export interface ReviewerApplicationListItem {
  applicationUUID: string;
  businessName: string;
  registrationNumber: string;
  ownerName: string;
  contactEmail: string;
  status: ApplicationStatus;
  submittedAt: string | null;
  aiReview: AiReviewSummary | null;
}

export interface ReviewerApplicationsPage {
  items: ReviewerApplicationListItem[];
  total: number;
  page: number;
  limit: number;
}

export interface ReviewerApplicationDetail extends BusinessApplication {
  decidedBy: string | null;
  decidedByName: string | null;
  aiReview: AiReview | null;
}

export type ReviewerApplicationsResponse = ApiResponse<ReviewerApplicationsPage>;
export type ReviewerApplicationDetailResponse = ApiResponse<ReviewerApplicationDetail>;
export type RetryAiReviewResponse = ApiMessageResponse;
export type DecideApplicationResponse = ApiResponse<ReviewerApplicationDetail>;
