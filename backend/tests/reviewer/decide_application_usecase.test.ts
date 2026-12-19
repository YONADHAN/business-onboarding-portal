import { DecideApplicationUseCase } from '../../src/application/usecases/implementations/reviewer/decide_application_usecase.js';
import { ApplicationDecision, ApplicationStatus } from '../../src/shared/constants/enum.js';
import {
  APPLICATION_UUID,
  buildApplication,
  createRepositoryMock,
} from '../business_application/business_application_mocks.js';
import { createAiReviewRepositoryMock } from '../ai_review/ai_review_mocks.js';

const REVIEWER = { reviewerUUID: 'REVIEWER_1', reviewerName: 'Reviewer' };

describe('DecideApplicationUseCase', () => {
  const setup = (status: ApplicationStatus) => {
    const applicationRepository = createRepositoryMock();
    const aiReviewRepository = createAiReviewRepositoryMock();
    applicationRepository.findOne.mockResolvedValue(buildApplication({ status }));
    applicationRepository.update.mockImplementation(async (_filter, data) => buildApplication(data));
    aiReviewRepository.findAiReviewByApplicationId.mockResolvedValue(null);
    const useCase = new DecideApplicationUseCase(applicationRepository, aiReviewRepository);
    return { applicationRepository, useCase };
  };

  it('approves an AI reviewed application with an atomic status filter', async () => {
    const { applicationRepository, useCase } = setup(ApplicationStatus.AI_REVIEWED);

    const result = await useCase.execute({
      applicationUUID: APPLICATION_UUID,
      ...REVIEWER,
      decision: ApplicationDecision.APPROVED,
      note: '  Looks good  ',
    });

    expect(result.status).toBe(ApplicationStatus.APPROVED);
    expect(result.decision).toBe(ApplicationDecision.APPROVED);
    expect(result.decisionNote).toBe('Looks good');
    expect(result.decidedByName).toBe('Reviewer');
    expect(applicationRepository.update).toHaveBeenCalledWith(
      { applicationUUID: APPLICATION_UUID, status: ApplicationStatus.AI_REVIEWED },
      expect.objectContaining({
        status: ApplicationStatus.APPROVED,
        decidedBy: 'REVIEWER_1',
        decidedAt: expect.any(Date),
      }),
    );
  });

  it('approves without a note', async () => {
    const { useCase } = setup(ApplicationStatus.AI_REVIEWED);

    const result = await useCase.execute({
      applicationUUID: APPLICATION_UUID,
      ...REVIEWER,
      decision: ApplicationDecision.APPROVED,
      note: null,
    });

    expect(result.decisionNote).toBeNull();
  });

  it('rejects an AI failed application with a note', async () => {
    const { useCase } = setup(ApplicationStatus.AI_FAILED);

    const result = await useCase.execute({
      applicationUUID: APPLICATION_UUID,
      ...REVIEWER,
      decision: ApplicationDecision.REJECTED,
      note: 'Registration number does not match the certificate',
    });

    expect(result.status).toBe(ApplicationStatus.REJECTED);
    expect(result.decision).toBe(ApplicationDecision.REJECTED);
  });

  it.each([null, '   ', 'bad'])('returns 400 when rejecting with note %p', async (note) => {
    const { applicationRepository, useCase } = setup(ApplicationStatus.AI_REVIEWED);

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, ...REVIEWER, decision: ApplicationDecision.REJECTED, note }),
    ).rejects.toMatchObject({ statusCode: 400 });
    expect(applicationRepository.update).not.toHaveBeenCalled();
  });

  it.each([ApplicationStatus.SUBMITTED, ApplicationStatus.AI_REVIEW_IN_PROGRESS, ApplicationStatus.DRAFT])(
    'returns 409 before the AI review for %s',
    async (status) => {
      const { applicationRepository, useCase } = setup(status);

      await expect(
        useCase.execute({ applicationUUID: APPLICATION_UUID, ...REVIEWER, decision: ApplicationDecision.APPROVED, note: null }),
      ).rejects.toMatchObject({ statusCode: 409, message: 'Application must be AI reviewed before a decision' });
      expect(applicationRepository.update).not.toHaveBeenCalled();
    },
  );

  it.each([ApplicationStatus.APPROVED, ApplicationStatus.REJECTED])('returns 409 when already %s', async (status) => {
    const { applicationRepository, useCase } = setup(status);

    await expect(
      useCase.execute({
        applicationUUID: APPLICATION_UUID,
        ...REVIEWER,
        decision: ApplicationDecision.REJECTED,
        note: 'Changing my mind',
      }),
    ).rejects.toMatchObject({ statusCode: 409 });
    expect(applicationRepository.update).not.toHaveBeenCalled();
  });

  it('returns 409 when another reviewer decided first', async () => {
    const { applicationRepository, useCase } = setup(ApplicationStatus.AI_REVIEWED);
    applicationRepository.update.mockResolvedValue(null);

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, ...REVIEWER, decision: ApplicationDecision.APPROVED, note: null }),
    ).rejects.toMatchObject({ statusCode: 409 });
  });

  it('returns 404 when the application does not exist', async () => {
    const { applicationRepository, useCase } = setup(ApplicationStatus.AI_REVIEWED);
    applicationRepository.findOne.mockResolvedValue(null);

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, ...REVIEWER, decision: ApplicationDecision.APPROVED, note: null }),
    ).rejects.toMatchObject({ statusCode: 404 });
  });
});
