import { SubmitBusinessApplicationUseCase } from '../../src/application/usecases/implementations/business_application/submit_business_application_usecase.js';
import { ApplicationStatus } from '../../src/shared/constants/enum.js';
import {
  APPLICATION_UUID,
  OTHER_USER_UUID,
  OWNER_UUID,
  buildApplication,
  createRepositoryMock,
} from './business_application_mocks.js';

describe('SubmitBusinessApplicationUseCase', () => {
  const setup = () => {
    const repository = createRepositoryMock();
    const aiReviewTrigger = { trigger: jest.fn() };
    const useCase = new SubmitBusinessApplicationUseCase(repository, aiReviewTrigger);
    return { repository, aiReviewTrigger, useCase };
  };

  it('submits a complete draft owned by the user and triggers the AI review', async () => {
    const { repository, aiReviewTrigger, useCase } = setup();
    repository.findOne.mockResolvedValue(buildApplication());
    repository.update.mockImplementation(async (_filter, data) => buildApplication(data));

    const result = await useCase.execute({ applicationUUID: APPLICATION_UUID, userUUID: OWNER_UUID });

    expect(result.status).toBe(ApplicationStatus.SUBMITTED);
    expect(result.submittedAt).not.toBeNull();
    expect(repository.update).toHaveBeenCalledWith(
      { applicationUUID: APPLICATION_UUID, status: ApplicationStatus.DRAFT },
      expect.objectContaining({ status: ApplicationStatus.SUBMITTED, submittedAt: expect.any(Date) }),
    );
    expect(aiReviewTrigger.trigger).toHaveBeenCalledWith(APPLICATION_UUID);
  });

  it('returns 409 when the application is not a draft', async () => {
    const { repository, aiReviewTrigger, useCase } = setup();
    repository.findOne.mockResolvedValue(buildApplication({ status: ApplicationStatus.SUBMITTED }));

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, userUUID: OWNER_UUID }),
    ).rejects.toMatchObject({ statusCode: 409 });
    expect(repository.update).not.toHaveBeenCalled();
    expect(aiReviewTrigger.trigger).not.toHaveBeenCalled();
  });

  it('returns 403 when the user does not own the application', async () => {
    const { repository, useCase } = setup();
    repository.findOne.mockResolvedValue(buildApplication());

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, userUUID: OTHER_USER_UUID }),
    ).rejects.toMatchObject({ statusCode: 403 });
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('returns 400 when the document is missing', async () => {
    const { repository, useCase } = setup();
    repository.findOne.mockResolvedValue(buildApplication({ document: null }));

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, userUUID: OWNER_UUID }),
    ).rejects.toMatchObject({ statusCode: 400 });
    expect(repository.update).not.toHaveBeenCalled();
  });

  it('returns 404 when the application does not exist', async () => {
    const { repository, useCase } = setup();
    repository.findOne.mockResolvedValue(null);

    await expect(
      useCase.execute({ applicationUUID: APPLICATION_UUID, userUUID: OWNER_UUID }),
    ).rejects.toMatchObject({ statusCode: 404 });
  });
});
