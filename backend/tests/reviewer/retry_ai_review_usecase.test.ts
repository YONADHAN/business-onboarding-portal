import { RetryAiReviewUseCase } from '../../src/application/usecases/implementations/reviewer/retry_ai_review_usecase.js';
import { ApplicationStatus } from '../../src/shared/constants/enum.js';
import {
  APPLICATION_UUID,
  buildApplication,
  createRepositoryMock,
} from '../business_application/business_application_mocks.js';

describe('RetryAiReviewUseCase', () => {
  const setup = () => {
    const repository = createRepositoryMock();
    const aiReviewTrigger = { trigger: jest.fn() };
    return { repository, aiReviewTrigger, useCase: new RetryAiReviewUseCase(repository, aiReviewTrigger) };
  };

  it.each([ApplicationStatus.AI_FAILED, ApplicationStatus.SUBMITTED])('triggers a new review for %s', async (status) => {
    const { repository, aiReviewTrigger, useCase } = setup();
    repository.findOne.mockResolvedValue(buildApplication({ status }));

    await useCase.execute({ applicationUUID: APPLICATION_UUID });

    expect(aiReviewTrigger.trigger).toHaveBeenCalledWith(APPLICATION_UUID);
  });

  it.each([ApplicationStatus.DRAFT, ApplicationStatus.AI_REVIEWED, ApplicationStatus.APPROVED])(
    'returns 409 for %s',
    async (status) => {
      const { repository, aiReviewTrigger, useCase } = setup();
      repository.findOne.mockResolvedValue(buildApplication({ status }));

      await expect(useCase.execute({ applicationUUID: APPLICATION_UUID })).rejects.toMatchObject({ statusCode: 409 });
      expect(aiReviewTrigger.trigger).not.toHaveBeenCalled();
    },
  );
});
