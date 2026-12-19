import type { AiProvider, AiReviewFieldName } from '../../shared/constants/enum.js';
export type AiReviewSubmittedFields = Record<AiReviewFieldName, string>;
export type AiReviewDocumentContent = {
    kind: 'text';
    text: string;
} | {
    kind: 'image';
    base64: string;
    mimeType: string;
};
export type AiReviewDocumentKind = AiReviewDocumentContent['kind'];
export interface AiReviewInput {
    fields: AiReviewSubmittedFields;
    document: AiReviewDocumentContent;
    today: string;
}
export interface IAiReviewProvider {
    readonly name: AiProvider;
    modelFor(kind: AiReviewDocumentKind): string;
    review(input: AiReviewInput): Promise<unknown>;
}
//# sourceMappingURL=ai_review_provider.interface.d.ts.map