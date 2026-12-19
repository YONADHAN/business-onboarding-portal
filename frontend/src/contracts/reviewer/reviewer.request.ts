import type {
  ApplicationDecision,
  ApplicationStatus,
} from '@/contracts/business_application/business_application.response';

export interface ListReviewerApplicationsRequest {
  page: number;
  limit: number;
  status?: ApplicationStatus;
}

export interface DecideApplicationRequest {
  decision: ApplicationDecision;
  note?: string;
}
