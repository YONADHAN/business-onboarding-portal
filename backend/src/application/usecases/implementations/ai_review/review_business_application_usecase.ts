import { inject, injectable } from 'tsyringe';
import type { IApplicationEntity } from '../../../../domain/models/application_entity.js';
import type { IAiReviewIssue, IAiReviewStep } from '../../../../domain/models/ai_review_entity.js';
import { hasReviewableDocument, runAiReviewPrechecks } from '../../../../domain/policies/ai_review_precheck_policy.js';
import { assertTransition, getStatusesAllowedToMoveTo } from '../../../../domain/policies/application_status_policy.js';
import type { IAiReviewRepository } from '../../../../domain/repositories/ai_review/ai_review_repository.interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { IBusinessApplicationRepository } from '../../../../domain/repositories/business_application/business_application_repository.interface.js';
import type { AiReviewInput, IAiReviewProvider } from '../../../../domain/services/ai_review_provider.interface.js';
import type { IAppLogger } from '../../../../domain/services/app_logger.interface.js';
import type { IDocumentContentExtractor } from '../../../../domain/services/document_content_extractor.interface.js';
import type { IDocumentFetcher } from '../../../../domain/services/document_fetcher.interface.js';
import {
  AI_REVIEW_ERROR_REASONS,
  AI_REVIEW_MAX_ATTEMPTS,
  AI_REVIEW_STALE_CLAIM_MS,
  CounterRepositoryKey,
} from '../../../../shared/constants/constants.js';
import {
  AiReviewStatus,
  AiReviewStep,
  AiReviewStepStatus,
  ApplicationStatus,
} from '../../../../shared/constants/enum.js';
import { AiReviewError, toAiReviewErrorReason, toSafeErrorMessage } from '../../../../shared/error/ai_review_error.js';
import type {
  AiReviewOutcomeDTO,
  ReviewBusinessApplicationUseCaseRequestDTO,
} from '../../../dtos/ai_review/review_business_application_usecase_dto.js';
import { aiReviewModelOutputSchema, aiReviewResultSchema, type AiReviewResult } from '../../../validation/ai_review/ai_review_result_schema.js';
import {
  buildFailedOutput,
  buildUnreadableOutcome,
  getDocumentKind,
  mergePrecheckIssues,
  toAiReviewSubmittedFields,
} from '../../helpers/ai_review/ai_review_result_helper.js';
import { createAiReviewStep } from '../../helpers/ai_review/ai_review_step_helper.js';
import type { IReviewBusinessApplicationUseCase } from '../../interfaces/ai_review/review_business_application_usecase_interface.js';
import { mapAiReviewResultToEntity } from '../../mapper/ai_review/ai_review_entity_mapper.js';

@injectable()
export class ReviewBusinessApplicationUseCase implements IReviewBusinessApplicationUseCase {
  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IAiReviewRepository')
    private _aiReviewRepository: IAiReviewRepository,
    @inject('ICounterRepository')
    private _counterRepository: ICounterRepository,
    @inject('IAiReviewProvider')
    private _aiReviewProvider: IAiReviewProvider,
    @inject('IDocumentFetcher')
    private _documentFetcher: IDocumentFetcher,
    @inject('IDocumentContentExtractor')
    private _documentContentExtractor: IDocumentContentExtractor,
    @inject('IAppLogger')
    private _logger: IAppLogger,
  ) {}

  async execute({ applicationUUID }: ReviewBusinessApplicationUseCaseRequestDTO): Promise<void> {
    try {
      const application = await this._businessApplicationRepository.claimForAiReview(
        applicationUUID,
        getStatusesAllowedToMoveTo(ApplicationStatus.AI_REVIEW_IN_PROGRESS),
        new Date(Date.now() - AI_REVIEW_STALE_CLAIM_MS),
      );
      if (!application) {
        return;
      }
      await this.review(application);
    } catch (error) {
      this._logger.error(`AI review crashed for ${applicationUUID}: ${toSafeErrorMessage(error)}`);
    }
  }

  private async review(application: IApplicationEntity): Promise<void> {
    const steps: IAiReviewStep[] = [
      createAiReviewStep(AiReviewStep.CLAIMED, AiReviewStepStatus.OK, `Claimed by ${this._aiReviewProvider.name}`),
    ];
    const precheckIssues = runAiReviewPrechecks(application, new Date());
    steps.push(
      createAiReviewStep(
        AiReviewStep.PRECHECKS_DONE,
        AiReviewStepStatus.OK,
        `${precheckIssues.length} pre-check issue(s)`,
      ),
    );

    try {
      const outcome = await this.analyse(application, steps);
      await this.saveCompleted(application, outcome, precheckIssues, steps);
    } catch (error) {
      await this.saveFailed(application, precheckIssues, toAiReviewErrorReason(error), steps);
    }
  }

  private async analyse(application: IApplicationEntity, steps: IAiReviewStep[]): Promise<AiReviewOutcomeDTO> {
    if (!application.document || !hasReviewableDocument(application)) {
      steps.push(
        createAiReviewStep(AiReviewStep.DOCUMENT_FETCHED, AiReviewStepStatus.SKIPPED, 'No supported document'),
        createAiReviewStep(AiReviewStep.CONTENT_EXTRACTED, AiReviewStepStatus.SKIPPED, 'No supported document'),
        createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.SKIPPED, 'No supported document'),
      );
      return buildUnreadableOutcome(this._aiReviewProvider.name, application, null);
    }

    const fetched = await this._documentFetcher.fetch(application.document.url);
    steps.push(
      createAiReviewStep(
        AiReviewStep.DOCUMENT_FETCHED,
        AiReviewStepStatus.OK,
        `${fetched.mimeType}, ${fetched.buffer.length} bytes`,
      ),
    );

    const extracted = await this._documentContentExtractor.extract(fetched);
    if (!extracted.readable) {
      steps.push(
        createAiReviewStep(AiReviewStep.CONTENT_EXTRACTED, AiReviewStepStatus.FAILED, extracted.issue.code),
        createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.SKIPPED, 'Document not readable'),
      );
      return buildUnreadableOutcome(this._aiReviewProvider.name, application, extracted.issue);
    }

    steps.push(
      createAiReviewStep(
        AiReviewStep.CONTENT_EXTRACTED,
        AiReviewStepStatus.OK,
        extracted.content.kind === 'text' ? `text, ${extracted.content.text.length} characters` : 'image',
      ),
    );

    return this.callProviderWithRetry(
      {
        fields: toAiReviewSubmittedFields(application),
        document: extracted.content,
        today: new Date().toISOString().slice(0, 10),
      },
      steps,
    );
  }

  private async callProviderWithRetry(input: AiReviewInput, steps: IAiReviewStep[]): Promise<AiReviewOutcomeDTO> {
    const model = this._aiReviewProvider.modelFor(input.document.kind);
    let lastError: unknown = new AiReviewError(AI_REVIEW_ERROR_REASONS.SERVICE_ERROR);

    for (let attempt = 1; attempt <= AI_REVIEW_MAX_ATTEMPTS; attempt += 1) {
      try {
        const rawOutput = await this._aiReviewProvider.review(input);
        steps.push(
          createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.OK, `attempt ${attempt}, model ${model}`),
        );

        const parsed = aiReviewModelOutputSchema.safeParse(rawOutput);
        if (parsed.success) {
          steps.push(createAiReviewStep(AiReviewStep.OUTPUT_VALIDATED, AiReviewStepStatus.OK, `attempt ${attempt}`));
          return { provider: this._aiReviewProvider.name, model, output: parsed.data };
        }

        steps.push(
          createAiReviewStep(
            AiReviewStep.OUTPUT_VALIDATED,
            AiReviewStepStatus.FAILED,
            `attempt ${attempt}: ${parsed.error.issues.length} validation issue(s)`,
          ),
        );
        lastError = new AiReviewError(AI_REVIEW_ERROR_REASONS.INVALID_OUTPUT);
      } catch (error) {
        steps.push(
          createAiReviewStep(
            AiReviewStep.MODEL_CALLED,
            AiReviewStepStatus.FAILED,
            `attempt ${attempt}: ${toAiReviewErrorReason(error)}`,
          ),
        );
        lastError = error;
      }
    }

    throw lastError;
  }

  private async saveCompleted(
    application: IApplicationEntity,
    outcome: AiReviewOutcomeDTO,
    precheckIssues: IAiReviewIssue[],
    steps: IAiReviewStep[],
  ): Promise<void> {
    steps.push(createAiReviewStep(AiReviewStep.SAVED, AiReviewStepStatus.OK, 'AI review completed'));
    const result = aiReviewResultSchema.parse({
      ...mergePrecheckIssues(outcome.output, precheckIssues),
      provider: outcome.provider,
      model: outcome.model,
      status: AiReviewStatus.COMPLETED,
      steps,
      reviewedAt: new Date(),
      errorReason: null,
    });
    await this.persist(application, result, ApplicationStatus.AI_REVIEWED);
  }

  private async saveFailed(
    application: IApplicationEntity,
    precheckIssues: IAiReviewIssue[],
    reason: string,
    steps: IAiReviewStep[],
  ): Promise<void> {
    steps.push(createAiReviewStep(AiReviewStep.FAILED, AiReviewStepStatus.FAILED, reason));
    const result = aiReviewResultSchema.parse({
      ...buildFailedOutput(application, precheckIssues, reason),
      provider: this._aiReviewProvider.name,
      model: this._aiReviewProvider.modelFor(getDocumentKind(application)),
      status: AiReviewStatus.FAILED,
      steps,
      reviewedAt: new Date(),
      errorReason: reason,
    });
    await this.persist(application, result, ApplicationStatus.AI_FAILED);
  }

  private async persist(
    application: IApplicationEntity,
    result: AiReviewResult,
    nextStatus: ApplicationStatus,
  ): Promise<void> {
    assertTransition(application.status, nextStatus);

    const aiReviewUUID = await this._counterRepository.createNextUniqueId(CounterRepositoryKey.AI_REVIEW);
    await this._aiReviewRepository.create(
      mapAiReviewResultToEntity(aiReviewUUID, application.applicationUUID, result),
    );

    const updated = await this._businessApplicationRepository.update(
      { applicationUUID: application.applicationUUID, status: ApplicationStatus.AI_REVIEW_IN_PROGRESS },
      { status: nextStatus },
    );

    const message = `AI review ${aiReviewUUID} for ${application.applicationUUID}: ${result.status}, ${result.recommendation}, risk ${result.riskLevel}${result.errorReason ? `, reason: ${result.errorReason}` : ''}`;
    if (!updated) {
      this._logger.warn(`${message}. Application status was changed by someone else and was not updated.`);
      return;
    }
    if (result.status === AiReviewStatus.FAILED) {
      this._logger.warn(message);
      return;
    }
    this._logger.info(message);
  }
}
