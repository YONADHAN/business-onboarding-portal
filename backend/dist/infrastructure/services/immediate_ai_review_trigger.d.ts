import type { IReviewBusinessApplicationUseCase } from '../../application/usecases/interfaces/ai_review/review_business_application_usecase_interface.js';
import type { IAiReviewTrigger } from '../../domain/services/ai_review_trigger.interface.js';
import type { IAppLogger } from '../../domain/services/app_logger.interface.js';
export declare class ImmediateAiReviewTrigger implements IAiReviewTrigger {
    private _reviewBusinessApplicationUseCase;
    private _logger;
    constructor(_reviewBusinessApplicationUseCase: IReviewBusinessApplicationUseCase, _logger: IAppLogger);
    trigger(applicationUUID: string): void;
}
//# sourceMappingURL=immediate_ai_review_trigger.d.ts.map