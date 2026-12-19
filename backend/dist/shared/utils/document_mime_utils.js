import { DOCUMENT_MIME_TYPES } from '../constants/constants.js';
const SUPPORTED_MIME_TYPES = Object.values(DOCUMENT_MIME_TYPES);
export const isSupportedDocumentMimeType = (mimeType) => SUPPORTED_MIME_TYPES.includes(mimeType);
export const isImageMimeType = (mimeType) => mimeType === DOCUMENT_MIME_TYPES.JPEG || mimeType === DOCUMENT_MIME_TYPES.PNG;
export const detectDocumentMimeType = (buffer) => {
    if (buffer.subarray(0, 4).toString('latin1') === '%PDF') {
        return DOCUMENT_MIME_TYPES.PDF;
    }
    if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
        return DOCUMENT_MIME_TYPES.JPEG;
    }
    if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
        return DOCUMENT_MIME_TYPES.PNG;
    }
    return null;
};
//# sourceMappingURL=document_mime_utils.js.map