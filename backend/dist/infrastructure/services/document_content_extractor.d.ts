import type { ExtractedDocumentContent, IDocumentContentExtractor } from '../../domain/services/document_content_extractor.interface.js';
import type { FetchedDocument } from '../../domain/services/document_fetcher.interface.js';
export declare class DocumentContentExtractor implements IDocumentContentExtractor {
    extract({ buffer, mimeType }: FetchedDocument): Promise<ExtractedDocumentContent>;
    private extractPdf;
    private extractImage;
}
//# sourceMappingURL=document_content_extractor.d.ts.map