import type { FetchedDocument, IDocumentFetcher } from '../../domain/services/document_fetcher.interface.js';
export declare class HttpDocumentFetcher implements IDocumentFetcher {
    fetch(url: string): Promise<FetchedDocument>;
}
//# sourceMappingURL=http_document_fetcher.d.ts.map