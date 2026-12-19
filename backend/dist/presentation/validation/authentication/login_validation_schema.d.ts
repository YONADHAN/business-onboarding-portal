import { z } from 'zod';
import { Role } from '../../../shared/constants/enum.js';
export declare const loginValidationSchema: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
    role: z.ZodEnum<typeof Role>;
}, z.core.$strip>;
//# sourceMappingURL=login_validation_schema.d.ts.map