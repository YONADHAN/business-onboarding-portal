import { z } from 'zod';
import { ApplicationStatus } from '../../../shared/constants/enum.js';
export declare const listReviewerApplicationsQueryValidationSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    status: z.ZodPipe<z.ZodOptional<z.ZodEnum<{
        [ApplicationStatus.AI_FAILED]: ApplicationStatus.AI_FAILED;
        [ApplicationStatus.AI_REVIEW_IN_PROGRESS]: ApplicationStatus.AI_REVIEW_IN_PROGRESS;
        [ApplicationStatus.AI_REVIEWED]: ApplicationStatus.AI_REVIEWED;
        [ApplicationStatus.APPROVED]: ApplicationStatus.APPROVED;
        [ApplicationStatus.DRAFT]: ApplicationStatus.DRAFT;
        [ApplicationStatus.REJECTED]: ApplicationStatus.REJECTED;
        [ApplicationStatus.SUBMITTED]: ApplicationStatus.SUBMITTED;
    }>>, z.ZodTransform<ApplicationStatus | null, ApplicationStatus | undefined>>;
}, z.core.$strip>;
//# sourceMappingURL=list_reviewer_applications_query_validation_schema.d.ts.map