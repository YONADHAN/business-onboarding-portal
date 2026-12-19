import type { IApplicationEntity } from '../../../../domain/models/application_entity.js';
import { getApplicationAiReviewStatus } from '../../../../domain/policies/ai_review_status_policy.js';
import type {
  BusinessApplicationDetailResponseDTO,
  BusinessApplicationResponseDTO,
} from '../../../dtos/business_application/business_application_common_dto.js';

export const mapBusinessApplicationResponse = (
  application: IApplicationEntity,
): BusinessApplicationResponseDTO => ({
  applicationUUID: application.applicationUUID,
  businessName: application.businessName,
  registrationNumber: application.registrationNumber,
  registrationExpiryDate: application.registrationExpiryDate.toISOString(),
  ownerName: application.ownerName,
  contactEmail: application.contactEmail,
  document: application.document
    ? {
        url: application.document.url,
        fileName: application.document.fileName,
        mimeType: application.document.mimeType,
      }
    : null,
  status: application.status,
  decision: application.decision,
  decisionNote: application.decisionNote,
  decidedAt: application.decidedAt?.toISOString() ?? null,
  submittedAt: application.submittedAt?.toISOString() ?? null,
  createdAt: application.createdAt?.toISOString() ?? null,
  updatedAt: application.updatedAt?.toISOString() ?? null,
});

export const mapBusinessApplicationDetailResponse = (
  application: IApplicationEntity,
): BusinessApplicationDetailResponseDTO => ({
  ...mapBusinessApplicationResponse(application),
  aiReviewStatus: getApplicationAiReviewStatus(application.status),
});
