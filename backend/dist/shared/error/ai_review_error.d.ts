export declare class AiReviewError extends Error {
    readonly reason: string;
    constructor(reason: string);
}
export declare const toAiReviewErrorReason: (error: unknown) => string;
export declare const toSafeErrorMessage: (error: unknown) => string;
//# sourceMappingURL=ai_review_error.d.ts.map