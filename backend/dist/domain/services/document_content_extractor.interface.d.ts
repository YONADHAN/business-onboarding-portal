import type { IAiReviewIssue } from '../models/ai_review_entity.js';
import type { AiReviewDocumentContent } from './ai_review_provider.interface.js';
import type { FetchedDocument } from './document_fetcher.interface.js';
export type ExtractedDocumentContent = {
    readable: true;
    content: AiReviewDocumentContent;
} | {
    readable: false;
    issue: IAiReviewIssue;
};
export interface IDocumentContentExtractor {
    extract(document: FetchedDocument): Promise<ExtractedDocumentContent>;
}
//# sourceMappingURL=document_content_extractor.interface.d.ts.map