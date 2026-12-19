import { z } from 'zod';
export const listReviewerApplicationsQueryValidationSchema = z.object({
    page: z.coerce.number().int().min(1, { message: 'Page must be at least 1' }).default(1),
    limit: z.coerce
        .number()
        .int()
        .min(1, { message: 'Limit must be at least 1' })
        .max(50, { message: 'Limit must be at most 50' })
        .default(20),
});
//# sourceMappingURL=list_reviewer_applications_query_validation_schema.js.map