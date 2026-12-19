import type { ApplicationStatus } from '../../../../shared/constants/enum.js';
export interface BusinessApplicationDocumentMongoBase {
    url: string;
    publicId: string;
    resourceType: string;
    fileName: string;
    mimeType: string;
}
export interface BusinessApplicationMongoBase {
    applicationUUID: string;
    userUUID: string;
    businessName: string;
    registrationNumber: string;
    registrationExpiryDate: Date;
    ownerName: string;
    contactEmail: string;
    document: BusinessApplicationDocumentMongoBase | null;
    status: ApplicationStatus;
    rejectionReason: string | null;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    submittedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=business_application_mongo_base.d.ts.map