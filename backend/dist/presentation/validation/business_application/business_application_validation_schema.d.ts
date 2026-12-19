import { z } from 'zod';
export declare const createBusinessApplicationValidationSchema: z.ZodObject<{
    businessName: z.ZodString;
    registrationNumber: z.ZodString;
    registrationExpiryDate: z.ZodCoercedDate<unknown>;
    ownerName: z.ZodString;
    contactEmail: z.ZodEmail;
}, z.core.$strip>;
export declare const updateBusinessApplicationValidationSchema: z.ZodObject<{
    businessName: z.ZodOptional<z.ZodString>;
    registrationNumber: z.ZodOptional<z.ZodString>;
    registrationExpiryDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    ownerName: z.ZodOptional<z.ZodString>;
    contactEmail: z.ZodOptional<z.ZodEmail>;
}, z.core.$strip>;
//# sourceMappingURL=business_application_validation_schema.d.ts.map