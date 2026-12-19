import { z } from 'zod';
export const verifyOtpValidationSchema = z.object({
    email: z.email({ message: 'Invalid email format' }),
    otp: z.string().regex(/^\d{6}$/, { message: 'OTP must be a 6 digit number' }),
});
//# sourceMappingURL=verify_otp_validation_schema.js.map