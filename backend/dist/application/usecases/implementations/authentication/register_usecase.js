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
import { injectable, inject } from 'tsyringe';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { CounterRepositoryKey, ERROR_MESSAGES, HTTP_STATUS_CODE, } from '../../../../shared/constants/constants.js';
import { hashPassword } from '../../../../shared/utils/password_utils.js';
let RegisterUserUseCase = class RegisterUserUseCase {
    _userRepository;
    _counterRepository;
    _verifiedEmailRepository;
    constructor(_userRepository, _counterRepository, _verifiedEmailRepository) {
        this._userRepository = _userRepository;
        this._counterRepository = _counterRepository;
        this._verifiedEmailRepository = _verifiedEmailRepository;
    }
    async execute({ name, email, password, confirmPassword, }) {
        if (confirmPassword.trim() !== password.trim()) {
            throw new CustomError(ERROR_MESSAGES.PASSWORD_NOT_MATCH, HTTP_STATUS_CODE.CONFLICT);
        }
        const isExistingUser = await this._userRepository.findOne({ email: email.toLowerCase() });
        if (isExistingUser) {
            throw new CustomError(ERROR_MESSAGES.USER_ALREADY_EXISTS, HTTP_STATUS_CODE.METHOD_NOT_ALLOWED);
        }
        const verifiedEmail = await this._verifiedEmailRepository.findOne({
            email: email.toLowerCase(),
        });
        if (!verifiedEmail) {
            throw new CustomError(ERROR_MESSAGES.EMAIL_NOT_VERIFIED, HTTP_STATUS_CODE.UNAUTHORIZED);
        }
        const passwordHash = await hashPassword(password);
        const userUUID = await this._counterRepository.createNextUniqueId(CounterRepositoryKey.USER);
        const dataToSave = {
            userUUID,
            name,
            email: email.toLowerCase(),
            passwordHash,
            role: 'business',
        };
        await this._userRepository.create(dataToSave);
    }
};
RegisterUserUseCase = __decorate([
    injectable(),
    __param(0, inject('IUserRepository')),
    __param(1, inject('ICounterRepository')),
    __param(2, inject('IVerifiedEmailRepository')),
    __metadata("design:paramtypes", [Object, Object, Object])
], RegisterUserUseCase);
export { RegisterUserUseCase };
//# sourceMappingURL=register_usecase.js.map