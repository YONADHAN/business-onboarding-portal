import { z } from 'zod';
export const sendOtpValidationSchema = z.object({
    email: z.email({ message: 'Invalid email format' }),
});
//# sourceMappingURL=send_otp_validation_schema.js.map