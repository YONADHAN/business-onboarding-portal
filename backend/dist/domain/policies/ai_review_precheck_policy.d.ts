import type { IApplicationEntity } from '../models/application_entity.js';
import type { IAiReviewIssue } from '../models/ai_review_entity.js';
export declare const runAiReviewPrechecks: (application: IApplicationEntity, now: Date) => IAiReviewIssue[];
export declare const hasReviewableDocument: (application: IApplicationEntity) => boolean;
//# sourceMappingURL=ai_review_precheck_policy.d.ts.map