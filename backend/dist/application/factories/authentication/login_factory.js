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
import { ERROR_MESSAGES, HTTP_STATUS_CODE } from '../../../shared/constants/constants.js';
import { Role } from '../../../shared/constants/enum.js';
import { CustomError } from '../../../shared/error/customErrorHandler.js';
let LoginFactory = class LoginFactory {
    _businessLoginStrategy;
    _reviewerLoginStrategy;
    constructor(_businessLoginStrategy, _reviewerLoginStrategy) {
        this._businessLoginStrategy = _businessLoginStrategy;
        this._reviewerLoginStrategy = _reviewerLoginStrategy;
    }
    getStrategy(role) {
        switch (role) {
            case Role.BUSINESS:
                return this._businessLoginStrategy;
            case Role.REVIEWER:
                return this._reviewerLoginStrategy;
            default:
                throw new CustomError(ERROR_MESSAGES.INVALID_ROLE, HTTP_STATUS_CODE.BAD_REQUEST);
        }
    }
};
LoginFactory = __decorate([
    injectable(),
    __param(0, inject('IBusinessLoginStrategy')),
    __param(1, inject('IReviewerLoginStrategy')),
    __metadata("design:paramtypes", [Object, Object])
], LoginFactory);
export { LoginFactory };
//# sourceMappingURL=login_factory.js.map