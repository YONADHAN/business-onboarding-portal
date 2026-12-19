import { z } from 'zod';
import { Role } from '../../../shared/constants/enum.js';
export const accessTokenPayloadValidationSchema = z.object({
    userId: z.string(),
    userUUID: z.string(),
    email: z.string(),
    name: z.string(),
    role: z.enum(Role),
});
//# sourceMappingURL=access_token_payload_validation_schema.js.map