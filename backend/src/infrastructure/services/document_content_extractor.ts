import { injectable } from 'tsyringe';
import { extractText, getDocumentProxy } from 'unpdf';
import type {
  ExtractedDocumentContent,
  IDocumentContentExtractor,
} from '../../domain/services/document_content_extractor.interface.js';
import type { FetchedDocument } from '../../domain/services/document_fetcher.interface.js';
import {
  AI_REVIEW_ISSUE_CODES,
  AI_REVIEW_MAX_IMAGE_BYTES,
  AI_REVIEW_MAX_TEXT_LENGTH,
  AI_REVIEW_MIN_TEXT_CHARACTERS,
  DOCUMENT_MIME_TYPES,
} from '../../shared/constants/constants.js';
import { RiskLevel } from '../../shared/constants/enum.js';
import { isImageMimeType } from '../../shared/utils/document_mime_utils.js';

@injectable()
export class DocumentContentExtractor implements IDocumentContentExtractor {
  async extract({ buffer, mimeType }: FetchedDocument): Promise<ExtractedDocumentContent> {
    if (mimeType === DOCUMENT_MIME_TYPES.PDF) {
      return this.extractPdf(buffer);
    }
    if (isImageMimeType(mimeType)) {
      return this.extractImage(buffer, mimeType);
    }
    return {
      readable: false,
      issue: {
        severity: RiskLevel.HIGH,
        code: AI_REVIEW_ISSUE_CODES.UNSUPPORTED_DOCUMENT_TYPE,
        message: `Document type ${mimeType} is not supported.`,
      },
    };
  }

  private async extractPdf(buffer: Buffer): Promise<ExtractedDocumentContent> {
    let text: string;
    try {
      const pdf = await getDocumentProxy(new Uint8Array(buffer));
      ({ text } = await extractText(pdf, { mergePages: true }));
    } catch {
      return {
        readable: false,
        issue: {
          severity: RiskLevel.MEDIUM,
          code: AI_REVIEW_ISSUE_CODES.PDF_UNREADABLE,
          message: 'The PDF could not be parsed.',
        },
      };
    }

    const trimmed = text.replace(/[ \t]+/g, ' ').trim().slice(0, AI_REVIEW_MAX_TEXT_LENGTH);
    if (trimmed.replace(/\s/g, '').length < AI_REVIEW_MIN_TEXT_CHARACTERS) {
      return {
        readable: false,
        issue: {
          severity: RiskLevel.MEDIUM,
          code: AI_REVIEW_ISSUE_CODES.SCANNED_PDF_NO_TEXT,
          message: 'The PDF has no extractable text. It is probably scanned or empty.',
        },
      };
    }

    return { readable: true, content: { kind: 'text', text: trimmed } };
  }

  private extractImage(buffer: Buffer, mimeType: string): ExtractedDocumentContent {
    if (buffer.length > AI_REVIEW_MAX_IMAGE_BYTES) {
      return {
        readable: false,
        issue: {
          severity: RiskLevel.MEDIUM,
          code: AI_REVIEW_ISSUE_CODES.IMAGE_TOO_LARGE,
          message: 'The image is larger than 4MB and cannot be sent to the AI model.',
        },
      };
    }
    return { readable: true, content: { kind: 'image', base64: buffer.toString('base64'), mimeType } };
  }
}
