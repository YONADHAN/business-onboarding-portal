import { ReviewBusinessApplicationUseCase } from '../../src/application/usecases/implementations/ai_review/review_business_application_usecase.js';
import type { IAiReviewEntity } from '../../src/domain/models/ai_review_entity.js';
import {
  AiRecommendation,
  AiReviewStatus,
  ApplicationStatus,
  RiskLevel,
} from '../../src/shared/constants/enum.js';
import { AiReviewError } from '../../src/shared/error/ai_review_error.js';
import {
  APPLICATION_UUID,
  buildApplication,
  createRepositoryMock,
} from '../business_application/business_application_mocks.js';
import {
  buildValidModelOutput,
  createAiReviewRepositoryMock,
  createCounterRepositoryMock,
  createExtractorMock,
  createFetcherMock,
  createLoggerMock,
  createProviderMock,
} from './ai_review_mocks.js';

const setup = () => {
  const applicationRepository = createRepositoryMock();
  const aiReviewRepository = createAiReviewRepositoryMock();
  const counterRepository = createCounterRepositoryMock();
  const provider = createProviderMock();
  const fetcher = createFetcherMock();
  const extractor = createExtractorMock();
  const logger = createLoggerMock();

  applicationRepository.claimForAiReview.mockResolvedValue(
    buildApplication({ status: ApplicationStatus.AI_REVIEW_IN_PROGRESS, submittedAt: new Date() }),
  );
  applicationRepository.update.mockImplementation(async (_filter, data) => buildApplication(data));
  aiReviewRepository.create.mockImplementation(async (data) => data as IAiReviewEntity);

  const useCase = new ReviewBusinessApplicationUseCase(
    applicationRepository,
    aiReviewRepository,
    counterRepository,
    provider,
    fetcher,
    extractor,
    logger,
  );

  const savedReview = (): Partial<IAiReviewEntity> => {
    const call = aiReviewRepository.create.mock.calls[0];
    if (!call) {
      throw new Error('AI review was not saved');
    }
    return call[0];
  };

  const savedStatus = (): unknown => applicationRepository.update.mock.calls[0]?.[1].status;

  return { applicationRepository, aiReviewRepository, provider, fetcher, extractor, logger, useCase, savedReview, savedStatus };
};

describe('ReviewBusinessApplicationUseCase', () => {
  it('saves a completed AI review and moves the application to AI_REVIEWED', async () => {
    const { provider, useCase, savedReview, savedStatus, applicationRepository } = setup();
    provider.review.mockResolvedValue(buildValidModelOutput());

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(provider.review).toHaveBeenCalledTimes(1);
    expect(savedReview()).toMatchObject({
      applicationUUID: APPLICATION_UUID,
      status: AiReviewStatus.COMPLETED,
      recommendation: AiRecommendation.LIKELY_APPROVE,
      riskLevel: RiskLevel.LOW,
      errorReason: null,
    });
    expect(savedReview().steps?.map((step) => step.step)).toEqual([
      'CLAIMED',
      'PRECHECKS_DONE',
      'DOCUMENT_FETCHED',
      'CONTENT_EXTRACTED',
      'MODEL_CALLED',
      'OUTPUT_VALIDATED',
      'SAVED',
    ]);
    expect(savedStatus()).toBe(ApplicationStatus.AI_REVIEWED);
    expect(applicationRepository.update).toHaveBeenCalledWith(
      { applicationUUID: APPLICATION_UUID, status: ApplicationStatus.AI_REVIEW_IN_PROGRESS },
      { status: ApplicationStatus.AI_REVIEWED },
    );
  });

  it('saves a FAILED review and moves to AI_FAILED when the provider throws twice, without throwing', async () => {
    const { provider, useCase, savedReview, savedStatus } = setup();
    provider.review.mockRejectedValue(new AiReviewError('AI rate limited'));

    await expect(useCase.execute({ applicationUUID: APPLICATION_UUID })).resolves.toBeUndefined();

    expect(provider.review).toHaveBeenCalledTimes(2);
    expect(savedReview()).toMatchObject({
      status: AiReviewStatus.FAILED,
      recommendation: AiRecommendation.MANUAL_REVIEW,
      riskLevel: RiskLevel.HIGH,
      errorReason: 'AI rate limited',
    });
    expect(savedStatus()).toBe(ApplicationStatus.AI_FAILED);
  });

  it('saves a FAILED review when the provider returns a wrong shape twice', async () => {
    const { provider, useCase, savedReview, savedStatus } = setup();
    provider.review.mockResolvedValue({ verdict: 'looks fine' });

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(provider.review).toHaveBeenCalledTimes(2);
    expect(savedReview()).toMatchObject({ status: AiReviewStatus.FAILED, errorReason: 'AI returned invalid output' });
    expect(savedStatus()).toBe(ApplicationStatus.AI_FAILED);
  });

  it('retries once when the first output has a wrong shape and then succeeds', async () => {
    const { provider, useCase, savedReview, savedStatus } = setup();
    provider.review.mockResolvedValueOnce({ riskLevel: 'unknown' }).mockResolvedValueOnce(buildValidModelOutput());

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(provider.review).toHaveBeenCalledTimes(2);
    expect(savedReview()).toMatchObject({ status: AiReviewStatus.COMPLETED });
    expect(savedStatus()).toBe(ApplicationStatus.AI_REVIEWED);
  });

  it('does not call the provider for a scanned PDF and recommends a manual review', async () => {
    const { provider, extractor, useCase, savedReview, savedStatus } = setup();
    extractor.extract.mockResolvedValue({
      readable: false,
      issue: { severity: RiskLevel.MEDIUM, code: 'SCANNED_PDF_NO_TEXT', message: 'No text' },
    });

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(provider.review).not.toHaveBeenCalled();
    expect(savedReview()).toMatchObject({
      status: AiReviewStatus.COMPLETED,
      recommendation: AiRecommendation.MANUAL_REVIEW,
      documentReadable: false,
    });
    expect(savedReview().issues?.map((issue) => issue.code)).toContain('SCANNED_PDF_NO_TEXT');
    expect(savedStatus()).toBe(ApplicationStatus.AI_REVIEWED);
  });

  it('adds a HIGH pre-check issue and forces riskLevel HIGH for an expired registration', async () => {
    const { applicationRepository, provider, useCase, savedReview } = setup();
    applicationRepository.claimForAiReview.mockResolvedValue(
      buildApplication({
        status: ApplicationStatus.AI_REVIEW_IN_PROGRESS,
        registrationExpiryDate: new Date('2020-01-01T00:00:00.000Z'),
      }),
    );
    provider.review.mockResolvedValue(buildValidModelOutput());

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(savedReview().riskLevel).toBe(RiskLevel.HIGH);
    expect(savedReview().recommendation).toBe(AiRecommendation.NEEDS_ATTENTION);
    expect(savedReview().issues).toEqual(
      expect.arrayContaining([expect.objectContaining({ code: 'REGISTRATION_EXPIRED', severity: RiskLevel.HIGH })]),
    );
  });

  it('does nothing when the application cannot be claimed', async () => {
    const { applicationRepository, aiReviewRepository, provider, fetcher, useCase } = setup();
    applicationRepository.claimForAiReview.mockResolvedValue(null);

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(provider.review).not.toHaveBeenCalled();
    expect(fetcher.fetch).not.toHaveBeenCalled();
    expect(aiReviewRepository.create).not.toHaveBeenCalled();
    expect(applicationRepository.update).not.toHaveBeenCalled();
  });

  it('never throws even when the database fails', async () => {
    const { applicationRepository, logger, useCase } = setup();
    applicationRepository.claimForAiReview.mockRejectedValue(new Error('db down'));

    await expect(useCase.execute({ applicationUUID: APPLICATION_UUID })).resolves.toBeUndefined();
    expect(logger.error).toHaveBeenCalled();
  });
});
