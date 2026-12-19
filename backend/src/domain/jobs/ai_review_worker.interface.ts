export interface IAiReviewWorker {
  start(intervalMs: number): void;
  stop(): void;
  tick(): Promise<void>;
}
