import { UpdateBusinessApplicationUseCase } from '../../src/application/usecases/implementations/business_application/update_business_application_usecase.js';
import { ApplicationStatus } from '../../src/shared/constants/enum.js';
import {
  APPLICATION_UUID,
  OWNER_UUID,
  buildApplication,
  createFileStorageMock,
  createRepositoryMock,
} from './business_application_mocks.js';

describe('UpdateBusinessApplicationUseCase', () => {
  const setup = () => {
    const repository = createRepositoryMock();
    const fileStorage = createFileStorageMock();
    const useCase = new UpdateBusinessApplicationUseCase(repository, fileStorage);
    return { repository, fileStorage, useCase };
  };

  it('returns 409 when the application was already submitted', async () => {
    const { repository, fileStorage, useCase } = setup();
    repository.findOne.mockResolvedValue(
      buildApplication({ status: ApplicationStatus.SUBMITTED, submittedAt: new Date() }),
    );

    await expect(
      useCase.execute({
        applicationUUID: APPLICATION_UUID,
        userUUID: OWNER_UUID,
        fields: { businessName: 'New Name' },
        file: null,
      }),
    ).rejects.toMatchObject({ statusCode: 409 });
    expect(repository.update).not.toHaveBeenCalled();
    expect(fileStorage.uploadFile).not.toHaveBeenCalled();
  });

  it('updates a draft and replaces the document', async () => {
    const { repository, fileStorage, useCase } = setup();
    const original = buildApplication();
    repository.findOne.mockResolvedValue(original);
    fileStorage.uploadFile.mockResolvedValue({
      url: 'https://res.cloudinary.com/demo/raw/upload/new.pdf',
      public_id: 'business_applications/new.pdf',
      resource_type: 'raw',
    });
    fileStorage.deleteFile.mockResolvedValue();
    repository.update.mockImplementation(async (_filter, data) => buildApplication(data));

    const result = await useCase.execute({
      applicationUUID: APPLICATION_UUID,
      userUUID: OWNER_UUID,
      fields: { businessName: 'New Name', ownerName: undefined },
      file: { buffer: Buffer.from('pdf'), originalName: 'new.pdf', mimeType: 'application/pdf' },
    });

    expect(result.businessName).toBe('New Name');
    expect(result.document?.fileName).toBe('new.pdf');
    expect(fileStorage.uploadFile).toHaveBeenCalledWith(
      expect.objectContaining({ resource_type: 'raw', file_name: expect.stringMatching(/\.pdf$/) }),
    );
    expect(fileStorage.deleteFile).toHaveBeenCalledWith(
      original.document?.publicId,
      original.document?.resourceType,
    );
  });
});
