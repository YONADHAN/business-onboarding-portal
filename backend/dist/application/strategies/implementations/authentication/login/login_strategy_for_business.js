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
import { Role } from '../../../../../shared/constants/enum.js';
import { CustomError } from '../../../../../shared/error/customErrorHandler.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE, } from '../../../../../shared/constants/constants.js';
import { comparePassword } from '../../../../../shared/utils/password_utils.js';
import { mapLoginResponse } from '../../../../usecases/mapper/auth/login_usecase_response_mapper.js';
let BusinessLoginStrategy = class BusinessLoginStrategy {
    _userRepository;
    constructor(_userRepository) {
        this._userRepository = _userRepository;
    }
    async login({ email, password, }) {
        const user = await this._userRepository.findOne({
            email: email.toLowerCase(),
            role: Role.BUSINESS,
        });
        if (!user) {
            throw new CustomError(ERROR_MESSAGES.USER_NOT_FOUND, HTTP_STATUS_CODE.NOT_FOUND);
        }
        const isPasswordValid = await comparePassword(password, user.passwordHash);
        if (!isPasswordValid) {
            throw new CustomError(ERROR_MESSAGES.PASSWORD_IS_WRONG, HTTP_STATUS_CODE.BAD_REQUEST);
        }
        return mapLoginResponse(user);
    }
};
BusinessLoginStrategy = __decorate([
    injectable(),
    __param(0, inject('IUserRepository')),
    __metadata("design:paramtypes", [Object])
], BusinessLoginStrategy);
export { BusinessLoginStrategy };
//# sourceMappingURL=login_strategy_for_business.js.map