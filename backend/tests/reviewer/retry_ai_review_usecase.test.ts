import { RetryAiReviewUseCase } from '../../src/application/usecases/implementations/reviewer/retry_ai_review_usecase.js';
import { ApplicationStatus } from '../../src/shared/constants/enum.js';
import {
  APPLICATION_UUID,
  buildApplication,
  createRepositoryMock,
} from '../business_application/business_application_mocks.js';

describe('RetryAiReviewUseCase', () => {
  const setup = (status: ApplicationStatus) => {
    const repository = createRepositoryMock();
    const aiReviewTrigger = { trigger: jest.fn() };
    repository.findOne.mockResolvedValue(buildApplication({ status }));
    repository.update.mockImplementation(async (_filter, data) => buildApplication(data));
    return { repository, aiReviewTrigger, useCase: new RetryAiReviewUseCase(repository, aiReviewTrigger) };
  };

  it('moves an AI failed application back to SUBMITTED and triggers a review', async () => {
    const { repository, aiReviewTrigger, useCase } = setup(ApplicationStatus.AI_FAILED);

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(repository.update).toHaveBeenCalledWith(
      { applicationUUID: APPLICATION_UUID, status: ApplicationStatus.AI_FAILED },
      { status: ApplicationStatus.SUBMITTED },
    );
    expect(aiReviewTrigger.trigger).toHaveBeenCalledWith(APPLICATION_UUID);
  });

  it('triggers a review for a SUBMITTED application without changing its status', async () => {
    const { repository, aiReviewTrigger, useCase } = setup(ApplicationStatus.SUBMITTED);

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(repository.update).not.toHaveBeenCalled();
    expect(aiReviewTrigger.trigger).toHaveBeenCalledWith(APPLICATION_UUID);
  });

  it('returns 409 when the status changed concurrently', async () => {
    const { repository, aiReviewTrigger, useCase } = setup(ApplicationStatus.AI_FAILED);
    repository.update.mockResolvedValue(null);

    await expect(useCase.execute({ applicationUUID: APPLICATION_UUID })).rejects.toMatchObject({ statusCode: 409 });
    expect(aiReviewTrigger.trigger).not.toHaveBeenCalled();
  });

  it.each([ApplicationStatus.DRAFT, ApplicationStatus.AI_REVIEWED, ApplicationStatus.APPROVED])(
    'returns 409 for %s',
    async (status) => {
      const { aiReviewTrigger, useCase } = setup(status);

      await expect(useCase.execute({ applicationUUID: APPLICATION_UUID })).rejects.toMatchObject({ statusCode: 409 });
      expect(aiReviewTrigger.trigger).not.toHaveBeenCalled();
    },
  );
});
