import type { IAiReviewRepository } from '../../src/domain/repositories/ai_review/ai_review_repository.interface.js';
import type { ICounterRepository } from '../../src/domain/repositories/application/counter_repository.interface.js';
import type { IAiReviewProvider } from '../../src/domain/services/ai_review_provider.interface.js';
import type { IAppLogger } from '../../src/domain/services/app_logger.interface.js';
import type { IDocumentContentExtractor } from '../../src/domain/services/document_content_extractor.interface.js';
import type { IDocumentFetcher } from '../../src/domain/services/document_fetcher.interface.js';
import {
  AiProvider,
  AiRecommendation,
  AiReviewFieldName,
  FieldCheckStatus,
  RiskLevel,
} from '../../src/shared/constants/enum.js';

export const createAiReviewRepositoryMock = (): jest.Mocked<IAiReviewRepository> => ({
  create: jest.fn(),
  findOne: jest.fn(),
  findDocumentsWithPagination: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  findAiReviewByApplicationId: jest.fn(),
  findLatestByApplicationIds: jest.fn(),
});

export const createCounterRepositoryMock = (): jest.Mocked<ICounterRepository> => ({
  create: jest.fn(),
  findOne: jest.fn(),
  findDocumentsWithPagination: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  createNextUniqueId: jest.fn().mockResolvedValue('AI_REVIEW_1'),
});

export const createProviderMock = (): jest.Mocked<IAiReviewProvider> => ({
  name: AiProvider.GROQ,
  modelFor: jest.fn().mockReturnValue('test-model'),
  review: jest.fn(),
});

export const createFetcherMock = (): jest.Mocked<IDocumentFetcher> => ({
  fetch: jest.fn().mockResolvedValue({ buffer: Buffer.from('%PDF-1.4'), mimeType: 'application/pdf' }),
});

export const createExtractorMock = (): jest.Mocked<IDocumentContentExtractor> => ({
  extract: jest.fn().mockResolvedValue({
    readable: true,
    content: { kind: 'text', text: 'Certificate of registration for Acme Traders REG-12345 owned by Jane Doe' },
  }),
});

export const createLoggerMock = (): jest.Mocked<IAppLogger> => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
});

export const buildValidModelOutput = (overrides: Record<string, unknown> = {}): Record<string, unknown> => ({
  recommendation: AiRecommendation.LIKELY_APPROVE,
  riskLevel: RiskLevel.LOW,
  confidence: 0.92,
  summary: 'All submitted fields match the registration certificate.',
  documentReadable: true,
  fieldChecks: [
    {
      field: AiReviewFieldName.BUSINESS_NAME,
      submittedValue: 'Acme Traders',
      documentValue: 'ACME TRADERS',
      result: FieldCheckStatus.MATCH,
      note: 'Case differs only',
    },
  ],
  issues: [],
  ...overrides,
});
