import { z } from 'zod';
export const applicationIdParamValidationSchema = z.object({
    id: z.string().trim().min(1, { message: 'Application id is required' }),
});
//# sourceMappingURL=application_id_param_validation_schema.js.map