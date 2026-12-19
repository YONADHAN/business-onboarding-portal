import { container, instanceCachingFactory, type DependencyContainer } from 'tsyringe';
import Groq from 'groq-sdk';
import { EmailService } from '../../infrastructure/services/email_service.js';
import type { IEmailService } from '../../domain/services/email_service.interface.js';
import { CloudinaryFileStorageService } from '../../infrastructure/services/cloudinary_file_storage_service.js';
import type { ICloudinaryFileStorageService } from '../../domain/services/cloudinary_file_storage_service.interface.js';
import type { IAppLogger } from '../../domain/services/app_logger.interface.js';
import { WinstonAppLogger } from '../../infrastructure/services/winston_app_logger.js';
import type { IAiReviewProvider } from '../../domain/services/ai_review_provider.interface.js';
import { GroqAiReviewProvider } from '../../infrastructure/services/groq_ai_review_provider.js';
import { MockAiReviewProvider } from '../../infrastructure/services/mock_ai_review_provider.js';
import type { IDocumentFetcher } from '../../domain/services/document_fetcher.interface.js';
import { HttpDocumentFetcher } from '../../infrastructure/services/http_document_fetcher.js';
import type { IDocumentContentExtractor } from '../../domain/services/document_content_extractor.interface.js';
import { DocumentContentExtractor } from '../../infrastructure/services/document_content_extractor.js';
import type { IAiReviewTrigger } from '../../domain/services/ai_review_trigger.interface.js';
import { ImmediateAiReviewTrigger } from '../../infrastructure/services/immediate_ai_review_trigger.js';
import type { IAiReviewWorker } from '../../domain/jobs/ai_review_worker.interface.js';
import { AiReviewWorker } from '../../infrastructure/jobs/ai_review_worker.js';
import { config } from '../../shared/config/env.validation.js';
import { AiMode } from '../../shared/constants/enum.js';

export class ServiceRegistry {
  static registerServices(): void {
    container.register<IEmailService>('IEmailService', {
      useClass: EmailService,
    });

    container.register<ICloudinaryFileStorageService>('ICloudinaryFileStorageService', {
      useClass: CloudinaryFileStorageService,
    });

    container.registerSingleton<IAppLogger>('IAppLogger', WinstonAppLogger);

    container.register<IAiReviewProvider>('IAiReviewProvider', {
      useFactory: instanceCachingFactory((dependencyContainer) =>
        ServiceRegistry.createAiReviewProvider(dependencyContainer),
      ),
    });

    container.register<IDocumentFetcher>('IDocumentFetcher', {
      useClass: HttpDocumentFetcher,
    });

    container.register<IDocumentContentExtractor>('IDocumentContentExtractor', {
      useClass: DocumentContentExtractor,
    });

    container.register<IAiReviewTrigger>('IAiReviewTrigger', {
      useClass: ImmediateAiReviewTrigger,
    });

    container.registerSingleton<IAiReviewWorker>('IAiReviewWorker', AiReviewWorker);
  }

  private static createAiReviewProvider(dependencyContainer: DependencyContainer): IAiReviewProvider {
    const { mode, groqApiKey, groqTextModel, groqVisionModel, timeoutMs } = config.aiReview;

    if (mode !== AiMode.LIVE) {
      return new MockAiReviewProvider();
    }

    if (!groqApiKey || !groqTextModel || !groqVisionModel) {
      dependencyContainer
        .resolve<IAppLogger>('IAppLogger')
        .warn('AI_MODE=live but GROQ_API_KEY, GROQ_TEXT_MODEL or GROQ_VISION_MODEL is empty. Falling back to the MOCK AI review provider.');
      return new MockAiReviewProvider();
    }

    return new GroqAiReviewProvider(new Groq({ apiKey: groqApiKey, timeout: timeoutMs, maxRetries: 0 }), {
      textModel: groqTextModel,
      visionModel: groqVisionModel,
    });
  }
}
