import { container, instanceCachingFactory } from 'tsyringe';
import Groq from 'groq-sdk';
import { EmailService } from '../../infrastructure/services/email_service.js';
import { CloudinaryFileStorageService } from '../../infrastructure/services/cloudinary_file_storage_service.js';
import { WinstonAppLogger } from '../../infrastructure/services/winston_app_logger.js';
import { GroqAiReviewProvider } from '../../infrastructure/services/groq_ai_review_provider.js';
import { MockAiReviewProvider } from '../../infrastructure/services/mock_ai_review_provider.js';
import { HttpDocumentFetcher } from '../../infrastructure/services/http_document_fetcher.js';
import { DocumentContentExtractor } from '../../infrastructure/services/document_content_extractor.js';
import { ImmediateAiReviewTrigger } from '../../infrastructure/services/immediate_ai_review_trigger.js';
import { AiReviewWorker } from '../../infrastructure/jobs/ai_review_worker.js';
import { config } from '../../shared/config/env.validation.js';
import { AiMode } from '../../shared/constants/enum.js';
export class ServiceRegistry {
    static registerServices() {
        container.register('IEmailService', {
            useClass: EmailService,
        });
        container.register('ICloudinaryFileStorageService', {
            useClass: CloudinaryFileStorageService,
        });
        container.registerSingleton('IAppLogger', WinstonAppLogger);
        container.register('IAiReviewProvider', {
            useFactory: instanceCachingFactory((dependencyContainer) => ServiceRegistry.createAiReviewProvider(dependencyContainer)),
        });
        container.register('IDocumentFetcher', {
            useClass: HttpDocumentFetcher,
        });
        container.register('IDocumentContentExtractor', {
            useClass: DocumentContentExtractor,
        });
        container.register('IAiReviewTrigger', {
            useClass: ImmediateAiReviewTrigger,
        });
        container.registerSingleton('IAiReviewWorker', AiReviewWorker);
    }
    static createAiReviewProvider(dependencyContainer) {
        const { mode, groqApiKey, groqTextModel, groqVisionModel, timeoutMs } = config.aiReview;
        if (mode !== AiMode.LIVE) {
            return new MockAiReviewProvider();
        }
        if (!groqApiKey || !groqTextModel || !groqVisionModel) {
            dependencyContainer
                .resolve('IAppLogger')
                .warn('AI_MODE=live but GROQ_API_KEY, GROQ_TEXT_MODEL or GROQ_VISION_MODEL is empty. Falling back to the MOCK AI review provider.');
            return new MockAiReviewProvider();
        }
        return new GroqAiReviewProvider(new Groq({ apiKey: groqApiKey, timeout: timeoutMs, maxRetries: 0 }), {
            textModel: groqTextModel,
            visionModel: groqVisionModel,
        });
    }
}
//# sourceMappingURL=service_registry.js.map