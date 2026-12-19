import type { ApplicationAiReviewStatus, ApplicationDecision, ApplicationStatus } from '../../../shared/constants/enum.js';
export interface BusinessApplicationFieldsDTO {
    businessName: string;
    registrationNumber: string;
    registrationExpiryDate: Date;
    ownerName: string;
    contactEmail: string;
}
export type BusinessApplicationFieldsUpdateDTO = {
    [K in keyof BusinessApplicationFieldsDTO]?: BusinessApplicationFieldsDTO[K] | undefined;
};
export interface UploadedDocumentDTO {
    buffer: Buffer;
    originalName: string;
    mimeType: string;
}
export interface BusinessApplicationDocumentResponseDTO {
    url: string;
    fileName: string;
    mimeType: string;
}
export interface BusinessApplicationResponseDTO {
    applicationUUID: string;
    businessName: string;
    registrationNumber: string;
    registrationExpiryDate: string;
    ownerName: string;
    contactEmail: string;
    document: BusinessApplicationDocumentResponseDTO | null;
    status: ApplicationStatus;
    decision: ApplicationDecision | null;
    decisionNote: string | null;
    decidedAt: string | null;
    submittedAt: string | null;
    createdAt: string | null;
    updatedAt: string | null;
}
export interface BusinessApplicationDetailResponseDTO extends BusinessApplicationResponseDTO {
    aiReviewStatus: ApplicationAiReviewStatus;
}
//# sourceMappingURL=business_application_common_dto.d.ts.map