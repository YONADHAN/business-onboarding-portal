import { z } from 'zod';

export const sendOtpSchema = z.object({
  email: z.email({ message: 'Invalid email format' }),
});

export type SendOtpFormValues = z.infer<typeof sendOtpSchema>;
