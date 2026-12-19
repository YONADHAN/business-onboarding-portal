import { z } from 'zod';
const businessApplicationFields = {
    businessName: z
        .string({ error: 'Business name is required' })
        .trim()
        .min(2, { message: 'Business name must be at least 2 characters' })
        .max(100, { message: 'Business name must be less than 100 characters' }),
    registrationNumber: z
        .string({ error: 'Registration number is required' })
        .trim()
        .min(3, { message: 'Registration number must be at least 3 characters' })
        .max(50, { message: 'Registration number must be less than 50 characters' }),
    registrationExpiryDate: z.coerce
        .date({ error: 'Registration expiry date must be a valid date' })
        .refine((date) => date.getTime() > Date.now(), {
        message: 'Registration expiry date must be in the future',
    }),
    ownerName: z
        .string({ error: 'Owner name is required' })
        .trim()
        .min(2, { message: 'Owner name must be at least 2 characters' })
        .max(100, { message: 'Owner name must be less than 100 characters' }),
    contactEmail: z.email({ message: 'Invalid contact email format' }),
};
export const createBusinessApplicationValidationSchema = z.object(businessApplicationFields);
export const updateBusinessApplicationValidationSchema = z
    .object(businessApplicationFields)
    .partial();
//# sourceMappingURL=business_application_validation_schema.js.map