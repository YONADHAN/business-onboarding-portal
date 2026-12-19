import { injectable } from 'tsyringe';
import type { FetchedDocument, IDocumentFetcher } from '../../domain/services/document_fetcher.interface.js';
import { config } from '../../shared/config/env.validation.js';
import { AI_REVIEW_ERROR_REASONS, MAX_DOCUMENT_SIZE_BYTES } from '../../shared/constants/constants.js';
import { AiReviewError } from '../../shared/error/ai_review_error.js';
import { detectDocumentMimeType } from '../../shared/utils/document_mime_utils.js';

@injectable()
export class HttpDocumentFetcher implements IDocumentFetcher {
  async fetch(url: string): Promise<FetchedDocument> {
    let response: Response;
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(config.aiReview.timeoutMs) });
    } catch {
      throw new AiReviewError(AI_REVIEW_ERROR_REASONS.DOCUMENT_DOWNLOAD_FAILED);
    }

    if (!response.ok) {
      throw new AiReviewError(`${AI_REVIEW_ERROR_REASONS.DOCUMENT_DOWNLOAD_FAILED} (HTTP ${response.status})`);
    }

    if (Number(response.headers.get('content-length') ?? 0) > MAX_DOCUMENT_SIZE_BYTES) {
      throw new AiReviewError(AI_REVIEW_ERROR_REASONS.DOCUMENT_TOO_LARGE);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length > MAX_DOCUMENT_SIZE_BYTES) {
      throw new AiReviewError(AI_REVIEW_ERROR_REASONS.DOCUMENT_TOO_LARGE);
    }

    const mimeType = detectDocumentMimeType(buffer);
    if (!mimeType) {
      throw new AiReviewError(AI_REVIEW_ERROR_REASONS.UNSUPPORTED_DOCUMENT);
    }

    return { buffer, mimeType };
  }
}
