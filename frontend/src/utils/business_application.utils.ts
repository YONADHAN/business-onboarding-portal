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

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = BYTES_PER_KB * 1024;

export const formatFileSize = (bytes: number): string =>
  bytes >= BYTES_PER_MB ? `${(bytes / BYTES_PER_MB).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / BYTES_PER_KB))} KB`;

export const getDocumentTypeLabel = (mimeType: string, fileName: string): string =>
  mimeType === 'application/pdf' || fileName.toLowerCase().endsWith('.pdf') ? 'PDF' : 'IMG';

export const APPLICATION_STEPS = ['Draft', 'Submitted', 'AI review', 'Decision'] as const;

const STATUS_STEP_INDEX: Record<ApplicationStatus, number> = {
  [ApplicationStatus.DRAFT]: 0,
  [ApplicationStatus.SUBMITTED]: 1,
  [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: 2,
  [ApplicationStatus.AI_REVIEWED]: 2,
  [ApplicationStatus.AI_FAILED]: 2,
  [ApplicationStatus.APPROVED]: 3,
  [ApplicationStatus.REJECTED]: 3,
};

export const getApplicationStepIndex = (status: ApplicationStatus | null): number =>
  status ? STATUS_STEP_INDEX[status] : 0;

export interface ApplicationDetailItem {
  label: string;
  value: string;
}

export const getApplicationDetailItems = (application: BusinessApplication): ApplicationDetailItem[] => [
  { label: 'Application no.', value: application.applicationUUID },
  { label: 'Business name', value: application.businessName },
  { label: 'Registration number', value: application.registrationNumber },
  { label: 'Registration expiry date', value: formatDate(application.registrationExpiryDate) },
  { label: 'Owner name', value: application.ownerName },
  { label: 'Contact email', value: application.contactEmail },
  { label: 'Submitted on', value: formatDate(application.submittedAt) },
];
