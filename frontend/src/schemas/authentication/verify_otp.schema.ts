import { z } from 'zod';

export const OTP_LENGTH = 6;

export const verifyOtpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, { message: 'OTP must be a 6 digit number' }),
});

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;
