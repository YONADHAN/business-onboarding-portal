import { z } from 'zod';
import { Role } from '../../../shared/constants/enum.js';
export declare const accessTokenPayloadValidationSchema: z.ZodObject<{
    userId: z.ZodString;
    userUUID: z.ZodString;
    email: z.ZodString;
    name: z.ZodString;
    role: z.ZodEnum<typeof Role>;
}, z.core.$strip>;
//# sourceMappingURL=access_token_payload_validation_schema.d.ts.map