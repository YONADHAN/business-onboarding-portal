import type { IApplicationEntity } from '../../src/domain/models/application_entity.js';
import type { IBusinessApplicationRepository } from '../../src/domain/repositories/business_application/business_application_repository.interface.js';
import type { ICloudinaryFileStorageService } from '../../src/domain/services/cloudinary_file_storage_service.interface.js';
import { ApplicationStatus } from '../../src/shared/constants/enum.js';

export const OWNER_UUID = 'USER_1';
export const OTHER_USER_UUID = 'USER_2';
export const APPLICATION_UUID = 'APPLICATION_1';

export const buildApplication = (overrides: Partial<IApplicationEntity> = {}): IApplicationEntity => ({
  _id: 'mongo-id',
  applicationUUID: APPLICATION_UUID,
  userUUID: OWNER_UUID,
  businessName: 'Acme Traders',
  registrationNumber: 'REG-12345',
  registrationExpiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  ownerName: 'Jane Doe',
  contactEmail: 'jane@acme.com',
  document: {
    url: 'https://res.cloudinary.com/demo/image/upload/doc.pdf',
    publicId: 'business_applications/doc',
    resourceType: 'image',
    fileName: 'doc.pdf',
    mimeType: 'application/pdf',
  },
  status: ApplicationStatus.DRAFT,
  decision: null,
  decisionNote: null,
  decidedBy: null,
  decidedByName: null,
  decidedAt: null,
  submittedAt: null,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

export const createRepositoryMock = (): jest.Mocked<IBusinessApplicationRepository> => ({
  create: jest.fn(),
  findOne: jest.fn(),
  findDocumentsWithPagination: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  findLatestByUserUUID: jest.fn(),
  claimForAiReview: jest.fn(),
  findPendingAiReviews: jest.fn(),
  findSubmittedForReviewer: jest.fn(),
});

export const createFileStorageMock = (): jest.Mocked<ICloudinaryFileStorageService> => ({
  uploadFile: jest.fn(),
  deleteFile: jest.fn(),
});
