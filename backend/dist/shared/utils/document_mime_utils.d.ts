import { DOCUMENT_MIME_TYPES } from '../constants/constants.js';
export type SupportedDocumentMimeType = (typeof DOCUMENT_MIME_TYPES)[keyof typeof DOCUMENT_MIME_TYPES];
export declare const isSupportedDocumentMimeType: (mimeType: string) => mimeType is SupportedDocumentMimeType;
export declare const isImageMimeType: (mimeType: string) => boolean;
export declare const detectDocumentMimeType: (buffer: Buffer) => SupportedDocumentMimeType | null;
//# sourceMappingURL=document_mime_utils.d.ts.map