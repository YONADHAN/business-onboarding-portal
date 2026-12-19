import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { IAiReviewProvider } from '../../../../domain/services/ai_review_provider.interface.js';
import type { IAppLogger } from '../../../../domain/services/app_logger.interface.js';
import type { IDocumentContentExtractor } from '../../../../domain/services/document_content_extractor.interface.js';
import type { IDocumentFetcher } from '../../../../domain/services/document_fetcher.interface.js';
import type { ReviewBusinessApplicationUseCaseRequestDTO } from '../../../dtos/ai_review/review_business_application_usecase_dto.js';
import type { IReviewBusinessApplicationUseCase } from '../../interfaces/ai_review/review_business_application_usecase_interface.js';
export declare class ReviewBusinessApplicationUseCase implements IReviewBusinessApplicationUseCase {
    private _businessApplicationRepository;
    private _aiReviewRepository;
    private _counterRepository;
    private _aiReviewProvider;
    private _documentFetcher;
    private _documentContentExtractor;
    private _logger;
    constructor(_businessApplicationRepository: IBusinessApplicationRepository, _aiReviewRepository: IAiReviewRepository, _counterRepository: ICounterRepository, _aiReviewProvider: IAiReviewProvider, _documentFetcher: IDocumentFetcher, _documentContentExtractor: IDocumentContentExtractor, _logger: IAppLogger);
    execute({ applicationUUID }: ReviewBusinessApplicationUseCaseRequestDTO): Promise<void>;
    private review;
    private analyse;
    private callProviderWithRetry;
    private saveCompleted;
    private saveFailed;
    private persist;
}
//# sourceMappingURL=review_business_application_usecase.d.ts.map