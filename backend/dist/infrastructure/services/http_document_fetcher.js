var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { injectable } from 'tsyringe';
import { config } from '../../shared/config/env.validation.js';
import { AI_REVIEW_ERROR_REASONS, MAX_DOCUMENT_SIZE_BYTES } from '../../shared/constants/constants.js';
import { AiReviewError } from '../../shared/error/ai_review_error.js';
import { detectDocumentMimeType } from '../../shared/utils/document_mime_utils.js';
let HttpDocumentFetcher = class HttpDocumentFetcher {
    async fetch(url) {
        let response;
        try {
            response = await fetch(url, { signal: AbortSignal.timeout(config.aiReview.timeoutMs) });
        }
        catch {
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
};
HttpDocumentFetcher = __decorate([
    injectable()
], HttpDocumentFetcher);
export { HttpDocumentFetcher };
//# sourceMappingURL=http_document_fetcher.js.map