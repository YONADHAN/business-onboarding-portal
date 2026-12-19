export interface IAiReviewWorker {
    start(intervalMs: number): void;
    stop(): void;
    tick(): Promise<void>;
}
//# sourceMappingURL=ai_review_worker.interface.d.ts.map