export interface FetchedDocument {
    buffer: Buffer;
    mimeType: string;
}
export interface IDocumentFetcher {
    fetch(url: string): Promise<FetchedDocument>;
}
//# sourceMappingURL=document_fetcher.interface.d.ts.map