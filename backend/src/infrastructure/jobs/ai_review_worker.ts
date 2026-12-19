import { inject, injectable } from 'tsyringe';
import type { IReviewBusinessApplicationUseCase } from '../../application/usecases/interfaces/ai_review/review_business_application_usecase_interface.js';
import type { IAiReviewWorker } from '../../domain/jobs/ai_review_worker.interface.js';
import type { IBusinessApplicationRepository } from '../../domain/repositories/business_application/business_application_repository.interface.js';
import type { IAppLogger } from '../../domain/services/app_logger.interface.js';
import { AI_REVIEW_STALE_CLAIM_MS, AI_REVIEW_WORKER_BATCH_SIZE } from '../../shared/constants/constants.js';
import { toSafeErrorMessage } from '../../shared/error/ai_review_error.js';

@injectable()
export class AiReviewWorker implements IAiReviewWorker {
  private _timer: ReturnType<typeof setInterval> | null = null;
  private _isRunning = false;

  constructor(
    @inject('IBusinessApplicationRepository')
    private _businessApplicationRepository: IBusinessApplicationRepository,
    @inject('IReviewBusinessApplicationUseCase')
    private _reviewBusinessApplicationUseCase: IReviewBusinessApplicationUseCase,
    @inject('IAppLogger')
    private _logger: IAppLogger,
  ) {}

  start(intervalMs: number): void {
    if (this._timer) {
      return;
    }
    this._timer = setInterval(() => {
      void this.tick();
    }, intervalMs);
    setImmediate(() => {
      void this.tick();
    });
    this._logger.info(`AI review worker started, polling every ${intervalMs}ms`);
  }

  stop(): void {
    if (!this._timer) {
      return;
    }
    clearInterval(this._timer);
    this._timer = null;
    this._logger.info('AI review worker stopped');
  }

  async tick(): Promise<void> {
    if (this._isRunning) {
      return;
    }
    this._isRunning = true;
    try {
      const pending = await this._businessApplicationRepository.findPendingAiReviews(
        AI_REVIEW_WORKER_BATCH_SIZE,
        new Date(Date.now() - AI_REVIEW_STALE_CLAIM_MS),
      );
      for (const application of pending) {
        await this._reviewBusinessApplicationUseCase.execute({ applicationUUID: application.applicationUUID });
      }
    } catch (error) {
      this._logger.error(`AI review worker tick failed: ${toSafeErrorMessage(error)}`);
    } finally {
      this._isRunning = false;
    }
  }
}
