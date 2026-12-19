import type { IApplicationEntity } from '../../../../domain/models/application_entity.js';
import type { IAiReviewIssue } from '../../../../domain/models/ai_review_entity.js';
import type { AiReviewDocumentKind, AiReviewSubmittedFields } from '../../../../domain/services/ai_review_provider.interface.js';
import { type AiProvider } from '../../../../shared/constants/enum.js';
import type { AiReviewOutcomeDTO } from '../../../dtos/ai_review/review_business_application_usecase_dto.js';
import type { AiReviewModelOutput } from '../../../validation/ai_review/ai_review_result_schema.js';
export declare const toAiReviewSubmittedFields: (application: IApplicationEntity) => AiReviewSubmittedFields;
export declare const getDocumentKind: (application: IApplicationEntity) => AiReviewDocumentKind;
export declare const buildUnreadableOutcome: (provider: AiProvider, application: IApplicationEntity, issue: IAiReviewIssue | null) => AiReviewOutcomeDTO;
export declare const buildFailedOutput: (application: IApplicationEntity, precheckIssues: IAiReviewIssue[], reason: string) => AiReviewModelOutput;
export declare const mergePrecheckIssues: (output: AiReviewModelOutput, precheckIssues: IAiReviewIssue[]) => AiReviewModelOutput;
//# sourceMappingURL=ai_review_result_helper.d.ts.map