import type { IReviewBusinessApplicationUseCase } from '../../application/usecases/interfaces/ai_review/review_business_application_usecase_interface.js';
import type { IAiReviewWorker } from '../../domain/jobs/ai_review_worker.interface.js';
import type { IBusinessApplicationRepository } from '../../domain/repositories/business_application/business_application_repository.interface.js';
import type { IAppLogger } from '../../domain/services/app_logger.interface.js';
export declare class AiReviewWorker implements IAiReviewWorker {
    private _businessApplicationRepository;
    private _reviewBusinessApplicationUseCase;
    private _logger;
    private _timer;
    private _isRunning;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _reviewBusinessApplicationUseCase: IReviewBusinessApplicationUseCase, _logger: IAppLogger);
    start(intervalMs: number): void;
    stop(): void;
    tick(): Promise<void>;
}
//# sourceMappingURL=ai_review_worker.d.ts.map