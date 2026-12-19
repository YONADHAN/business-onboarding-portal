export interface BusinessApplicationFields {
  businessName: string;
  registrationNumber: string;
  registrationExpiryDate: string;
  ownerName: string;
  contactEmail: string;
}

export interface CreateBusinessApplicationRequest {
  fields: BusinessApplicationFields;
  document: File | null;
}

export interface UpdateBusinessApplicationRequest {
  id: string;
  fields: Partial<BusinessApplicationFields>;
  document: File | null;
}
