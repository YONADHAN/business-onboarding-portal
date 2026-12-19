import { DocumentContentExtractor } from '../../src/infrastructure/services/document_content_extractor.js';

const mockExtractText = jest.fn();

jest.mock('unpdf', () => ({
  getDocumentProxy: jest.fn().mockResolvedValue({}),
  extractText: (...args: unknown[]) => mockExtractText(...args),
}));

describe('DocumentContentExtractor', () => {
  const extractor = new DocumentContentExtractor();

  it('marks a PDF with almost no text as SCANNED_PDF_NO_TEXT', async () => {
    mockExtractText.mockResolvedValue({ totalPages: 1, text: '   \n  page 1  ' });

    const result = await extractor.extract({ buffer: Buffer.from('%PDF'), mimeType: 'application/pdf' });

    expect(result).toMatchObject({ readable: false, issue: { code: 'SCANNED_PDF_NO_TEXT' } });
  });

  it('returns trimmed text for a text PDF', async () => {
    mockExtractText.mockResolvedValue({ totalPages: 1, text: 'A'.repeat(20000) });

    const result = await extractor.extract({ buffer: Buffer.from('%PDF'), mimeType: 'application/pdf' });

    expect(result.readable).toBe(true);
    if (result.readable && result.content.kind === 'text') {
      expect(result.content.text).toHaveLength(15000);
    }
  });

  it('rejects images larger than 4MB with IMAGE_TOO_LARGE', async () => {
    const result = await extractor.extract({
      buffer: Buffer.alloc(4 * 1024 * 1024 + 1),
      mimeType: 'image/jpeg',
    });

    expect(result).toMatchObject({ readable: false, issue: { code: 'IMAGE_TOO_LARGE' } });
  });

  it('returns base64 content for a small image', async () => {
    const result = await extractor.extract({ buffer: Buffer.from([1, 2, 3]), mimeType: 'image/png' });

    expect(result).toEqual({ readable: true, content: { kind: 'image', base64: 'AQID', mimeType: 'image/png' } });
  });
});
