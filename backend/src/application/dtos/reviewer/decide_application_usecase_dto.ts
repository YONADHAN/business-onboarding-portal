import type { ApplicationDecision } from '../../../shared/constants/enum.js';

export interface DecideApplicationUseCaseRequestDTO {
  applicationUUID: string;
  reviewerUUID: string;
  reviewerName: string;
  decision: ApplicationDecision;
  note: string | null;
}
