import { z } from 'zod';
import { Role } from '../../../shared/constants/enum.js';
export const loginValidationSchema = z.object({
    email: z.email({ message: 'Invalid email format' }),
    password: z.string({ error: 'Password is required' }).min(1, { message: 'Password is required' }),
    role: z.enum(Role, { message: 'Invalid role' }),
});
//# sourceMappingURL=login_validation_schema.js.map