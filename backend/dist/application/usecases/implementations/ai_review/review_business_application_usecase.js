var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { inject, injectable } from 'tsyringe';
import { hasReviewableDocument, runAiReviewPrechecks } from '../../../../domain/policies/ai_review_precheck_policy.js';
import { assertTransition, getStatusesAllowedToMoveTo } from '../../../../domain/policies/application_status_policy.js';
import { AI_REVIEW_ERROR_REASONS, AI_REVIEW_MAX_ATTEMPTS, AI_REVIEW_STALE_CLAIM_MS, CounterRepositoryKey, } from '../../../../shared/constants/constants.js';
import { AiReviewStatus, AiReviewStep, AiReviewStepStatus, ApplicationStatus, } from '../../../../shared/constants/enum.js';
import { AiReviewError, toAiReviewErrorReason, toSafeErrorMessage } from '../../../../shared/error/ai_review_error.js';
import { aiReviewModelOutputSchema, aiReviewResultSchema } from '../../../validation/ai_review/ai_review_result_schema.js';
import { buildFailedOutput, buildUnreadableOutcome, getDocumentKind, mergePrecheckIssues, toAiReviewSubmittedFields, } from '../../helpers/ai_review/ai_review_result_helper.js';
import { createAiReviewStep } from '../../helpers/ai_review/ai_review_step_helper.js';
import { mapAiReviewResultToEntity } from '../../mapper/ai_review/ai_review_entity_mapper.js';
let ReviewBusinessApplicationUseCase = class ReviewBusinessApplicationUseCase {
    _businessApplicationRepository;
    _aiReviewRepository;
    _counterRepository;
    _aiReviewProvider;
    _documentFetcher;
    _documentContentExtractor;
    _logger;
    constructor(_businessApplicationRepository, _aiReviewRepository, _counterRepository, _aiReviewProvider, _documentFetcher, _documentContentExtractor, _logger) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._aiReviewRepository = _aiReviewRepository;
        this._counterRepository = _counterRepository;
        this._aiReviewProvider = _aiReviewProvider;
        this._documentFetcher = _documentFetcher;
        this._documentContentExtractor = _documentContentExtractor;
        this._logger = _logger;
    }
    async execute({ applicationUUID }) {
        try {
            const application = await this._businessApplicationRepository.claimForAiReview(applicationUUID, getStatusesAllowedToMoveTo(ApplicationStatus.AI_REVIEW_IN_PROGRESS), new Date(Date.now() - AI_REVIEW_STALE_CLAIM_MS));
            if (!application) {
                return;
            }
            await this.review(application);
        }
        catch (error) {
            this._logger.error(`AI review crashed for ${applicationUUID}: ${toSafeErrorMessage(error)}`);
        }
    }
    async review(application) {
        const steps = [
            createAiReviewStep(AiReviewStep.CLAIMED, AiReviewStepStatus.OK, `Claimed by ${this._aiReviewProvider.name}`),
        ];
        const precheckIssues = runAiReviewPrechecks(application, new Date());
        steps.push(createAiReviewStep(AiReviewStep.PRECHECKS_DONE, AiReviewStepStatus.OK, `${precheckIssues.length} pre-check issue(s)`));
        try {
            const outcome = await this.analyse(application, steps);
            await this.saveCompleted(application, outcome, precheckIssues, steps);
        }
        catch (error) {
            await this.saveFailed(application, precheckIssues, toAiReviewErrorReason(error), steps);
        }
    }
    async analyse(application, steps) {
        if (!application.document || !hasReviewableDocument(application)) {
            steps.push(createAiReviewStep(AiReviewStep.DOCUMENT_FETCHED, AiReviewStepStatus.SKIPPED, 'No supported document'), createAiReviewStep(AiReviewStep.CONTENT_EXTRACTED, AiReviewStepStatus.SKIPPED, 'No supported document'), createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.SKIPPED, 'No supported document'));
            return buildUnreadableOutcome(this._aiReviewProvider.name, application, null);
        }
        const fetched = await this._documentFetcher.fetch(application.document.url);
        steps.push(createAiReviewStep(AiReviewStep.DOCUMENT_FETCHED, AiReviewStepStatus.OK, `${fetched.mimeType}, ${fetched.buffer.length} bytes`));
        const extracted = await this._documentContentExtractor.extract(fetched);
        if (!extracted.readable) {
            steps.push(createAiReviewStep(AiReviewStep.CONTENT_EXTRACTED, AiReviewStepStatus.FAILED, extracted.issue.code), createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.SKIPPED, 'Document not readable'));
            return buildUnreadableOutcome(this._aiReviewProvider.name, application, extracted.issue);
        }
        steps.push(createAiReviewStep(AiReviewStep.CONTENT_EXTRACTED, AiReviewStepStatus.OK, extracted.content.kind === 'text' ? `text, ${extracted.content.text.length} characters` : 'image'));
        return this.callProviderWithRetry({
            fields: toAiReviewSubmittedFields(application),
            document: extracted.content,
            today: new Date().toISOString().slice(0, 10),
        }, steps);
    }
    async callProviderWithRetry(input, steps) {
        const model = this._aiReviewProvider.modelFor(input.document.kind);
        let lastError = new AiReviewError(AI_REVIEW_ERROR_REASONS.SERVICE_ERROR);
        for (let attempt = 1; attempt <= AI_REVIEW_MAX_ATTEMPTS; attempt += 1) {
            try {
                const rawOutput = await this._aiReviewProvider.review(input);
                steps.push(createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.OK, `attempt ${attempt}, model ${model}`));
                const parsed = aiReviewModelOutputSchema.safeParse(rawOutput);
                if (parsed.success) {
                    steps.push(createAiReviewStep(AiReviewStep.OUTPUT_VALIDATED, AiReviewStepStatus.OK, `attempt ${attempt}`));
                    return { provider: this._aiReviewProvider.name, model, output: parsed.data };
                }
                steps.push(createAiReviewStep(AiReviewStep.OUTPUT_VALIDATED, AiReviewStepStatus.FAILED, `attempt ${attempt}: ${parsed.error.issues.length} validation issue(s)`));
                lastError = new AiReviewError(AI_REVIEW_ERROR_REASONS.INVALID_OUTPUT);
            }
            catch (error) {
                steps.push(createAiReviewStep(AiReviewStep.MODEL_CALLED, AiReviewStepStatus.FAILED, `attempt ${attempt}: ${toAiReviewErrorReason(error)}`));
                lastError = error;
            }
        }
        throw lastError;
    }
    async saveCompleted(application, outcome, precheckIssues, steps) {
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
    async saveFailed(application, precheckIssues, reason, steps) {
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
    async persist(application, result, nextStatus) {
        assertTransition(application.status, nextStatus);
        const aiReviewUUID = await this._counterRepository.createNextUniqueId(CounterRepositoryKey.AI_REVIEW);
        await this._aiReviewRepository.create(mapAiReviewResultToEntity(aiReviewUUID, application.applicationUUID, result));
        const updated = await this._businessApplicationRepository.update({ applicationUUID: application.applicationUUID, status: ApplicationStatus.AI_REVIEW_IN_PROGRESS }, { status: nextStatus });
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
};
ReviewBusinessApplicationUseCase = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('IAiReviewRepository')),
    __param(2, inject('ICounterRepository')),
    __param(3, inject('IAiReviewProvider')),
    __param(4, inject('IDocumentFetcher')),
    __param(5, inject('IDocumentContentExtractor')),
    __param(6, inject('IAppLogger')),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, Object, Object])
], ReviewBusinessApplicationUseCase);
export { ReviewBusinessApplicationUseCase };
//# sourceMappingURL=review_business_application_usecase.js.map