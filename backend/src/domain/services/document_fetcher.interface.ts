export interface FetchedDocument {
  buffer: Buffer;
  mimeType: string;
}

export interface IDocumentFetcher {
  fetch(url: string): Promise<FetchedDocument>;
}
