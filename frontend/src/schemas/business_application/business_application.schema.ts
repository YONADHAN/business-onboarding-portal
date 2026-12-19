import { z } from 'zod';

export const MAX_DOCUMENT_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_DOCUMENT_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export const DOCUMENT_ACCEPT = '.pdf,.jpg,.jpeg,.png';

const documentSchema = z
  .instanceof(File)
  .refine((file) => ALLOWED_DOCUMENT_MIME_TYPES.includes(file.type), {
    message: 'Only PDF, JPG or PNG files are allowed',
  })
  .refine((file) => file.size <= MAX_DOCUMENT_SIZE_BYTES, {
    message: 'Document must be 5MB or smaller',
  })
  .nullable();

const baseSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, { message: 'Business name must be at least 2 characters' })
    .max(100, { message: 'Business name must be less than 100 characters' }),
  registrationNumber: z
    .string()
    .trim()
    .min(3, { message: 'Registration number must be at least 3 characters' })
    .max(50, { message: 'Registration number must be less than 50 characters' }),
  registrationExpiryDate: z
    .string()
    .min(1, { message: 'Registration expiry date is required' })
    .refine((value) => new Date(value).getTime() > Date.now(), {
      message: 'Registration expiry date must be in the future',
    }),
  ownerName: z
    .string()
    .trim()
    .min(2, { message: 'Owner name must be at least 2 characters' })
    .max(100, { message: 'Owner name must be less than 100 characters' }),
  contactEmail: z.email({ message: 'Invalid contact email format' }),
  document: documentSchema,
});

export const buildBusinessApplicationSchema = (requireDocument: boolean) =>
  baseSchema.refine((values) => !requireDocument || values.document !== null, {
    message: 'Business document is required',
    path: ['document'],
  });

export type BusinessApplicationFormValues = z.infer<typeof baseSchema>;
