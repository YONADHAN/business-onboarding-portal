import type { ApplicationStatus } from '../../shared/constants/enum.js';
export interface IApplicationDocument {
    url: string;
    publicId: string;
    resourceType: string;
    fileName: string;
    mimeType: string;
}
export interface IApplicationEntity {
    _id?: string;
    applicationUUID: string;
    userUUID: string;
    businessName: string;
    registrationNumber: string;
    registrationExpiryDate: Date;
    ownerName: string;
    contactEmail: string;
    document: IApplicationDocument | null;
    status: ApplicationStatus;
    rejectionReason: string | null;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    submittedAt: Date | null;
    createdAt?: Date;
    updatedAt?: Date;
}
//# sourceMappingURL=application_entity.d.ts.map