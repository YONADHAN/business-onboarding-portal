var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { inject, injectable } from 'tsyringe';
import { AI_REVIEW_STALE_CLAIM_MS, AI_REVIEW_WORKER_BATCH_SIZE } from '../../shared/constants/constants.js';
import { toSafeErrorMessage } from '../../shared/error/ai_review_error.js';
let AiReviewWorker = class AiReviewWorker {
    _businessApplicationRepository;
    _reviewBusinessApplicationUseCase;
    _logger;
    _timer = null;
    _isRunning = false;
    constructor(_businessApplicationRepository, _reviewBusinessApplicationUseCase, _logger) {
        this._businessApplicationRepository = _businessApplicationRepository;
        this._reviewBusinessApplicationUseCase = _reviewBusinessApplicationUseCase;
        this._logger = _logger;
    }
    start(intervalMs) {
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
    stop() {
        if (!this._timer) {
            return;
        }
        clearInterval(this._timer);
        this._timer = null;
        this._logger.info('AI review worker stopped');
    }
    async tick() {
        if (this._isRunning) {
            return;
        }
        this._isRunning = true;
        try {
            const pending = await this._businessApplicationRepository.findPendingAiReviews(AI_REVIEW_WORKER_BATCH_SIZE, new Date(Date.now() - AI_REVIEW_STALE_CLAIM_MS));
            for (const application of pending) {
                await this._reviewBusinessApplicationUseCase.execute({ applicationUUID: application.applicationUUID });
            }
        }
        catch (error) {
            this._logger.error(`AI review worker tick failed: ${toSafeErrorMessage(error)}`);
        }
        finally {
            this._isRunning = false;
        }
    }
};
AiReviewWorker = __decorate([
    injectable(),
    __param(0, inject('IBusinessApplicationRepository')),
    __param(1, inject('IReviewBusinessApplicationUseCase')),
    __param(2, inject('IAppLogger')),
    __metadata("design:paramtypes", [Object, Object, Object])
], AiReviewWorker);
export { AiReviewWorker };
//# sourceMappingURL=ai_review_worker.js.map