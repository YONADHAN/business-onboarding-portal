import type { ApplicationDecision, ApplicationStatus } from '../../../../shared/constants/enum.js';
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
    decision: ApplicationDecision | null;
    decisionNote: string | null;
    decidedBy: string | null;
    decidedByName: string | null;
    decidedAt: Date | null;
    submittedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=business_application_mongo_base.d.ts.map