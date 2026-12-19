import { z } from 'zod';
import { ApplicationStatus } from '../../../shared/constants/enum.js';
const REVIEWER_VISIBLE_STATUSES = Object.values(ApplicationStatus).filter((status) => status !== ApplicationStatus.DRAFT);
export const listReviewerApplicationsQueryValidationSchema = z.object({
    page: z.coerce.number().int().min(1, { message: 'Page must be at least 1' }).default(1),
    limit: z.coerce
        .number()
        .int()
        .min(1, { message: 'Limit must be at least 1' })
        .max(50, { message: 'Limit must be at most 50' })
        .default(20),
    status: z
        .enum(REVIEWER_VISIBLE_STATUSES, { message: 'Invalid status filter' })
        .optional()
        .transform((status) => status ?? null),
});
//# sourceMappingURL=list_reviewer_applications_query_validation_schema.js.map