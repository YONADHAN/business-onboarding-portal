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
import { toSafeErrorMessage } from '../../shared/error/ai_review_error.js';
let ImmediateAiReviewTrigger = class ImmediateAiReviewTrigger {
    _reviewBusinessApplicationUseCase;
    _logger;
    constructor(_reviewBusinessApplicationUseCase, _logger) {
        this._reviewBusinessApplicationUseCase = _reviewBusinessApplicationUseCase;
        this._logger = _logger;
    }
    trigger(applicationUUID) {
        setImmediate(() => {
            this._reviewBusinessApplicationUseCase.execute({ applicationUUID }).catch((error) => {
                this._logger.error(`AI review trigger failed for ${applicationUUID}: ${toSafeErrorMessage(error)}`);
            });
        });
    }
};
ImmediateAiReviewTrigger = __decorate([
    injectable(),
    __param(0, inject('IReviewBusinessApplicationUseCase')),
    __param(1, inject('IAppLogger')),
    __metadata("design:paramtypes", [Object, Object])
], ImmediateAiReviewTrigger);
export { ImmediateAiReviewTrigger };
//# sourceMappingURL=immediate_ai_review_trigger.js.map