import {
  ApplicationStatus,
  type BusinessApplication,
} from '@/contracts/business_application/business_application.response';
import type { BusinessApplicationFields } from '@/contracts/business_application/business_application.request';
import type { BusinessApplicationFormValues } from '@/schemas/business_application/business_application.schema';

export const EMPTY_APPLICATION_FORM: BusinessApplicationFormValues = {
  businessName: '',
  registrationNumber: '',
  registrationExpiryDate: '',
  ownerName: '',
  contactEmail: '',
  document: null,
};

export const isDraftApplication = (application: BusinessApplication): boolean =>
  application.status === ApplicationStatus.DRAFT;

export const toApplicationFormValues = (application: BusinessApplication): BusinessApplicationFormValues => ({
  businessName: application.businessName,
  registrationNumber: application.registrationNumber,
  registrationExpiryDate: application.registrationExpiryDate.slice(0, 10),
  ownerName: application.ownerName,
  contactEmail: application.contactEmail,
  document: null,
});

export const toApplicationFields = ({
  businessName,
  registrationNumber,
  registrationExpiryDate,
  ownerName,
  contactEmail,
}: BusinessApplicationFormValues): BusinessApplicationFields => ({
  businessName,
  registrationNumber,
  registrationExpiryDate,
  ownerName,
  contactEmail,
});

export const getTomorrowDateInput = (): string => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().slice(0, 10);
};

export const formatDate = (value: string | null): string =>
  value ? new Date(value).toLocaleDateString(undefined, { dateStyle: 'medium' }) : '-';
