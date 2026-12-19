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
import { CounterRepositoryKey } from '../../../../shared/constants/constants.js';
import { Role } from '../../../../shared/constants/enum.js';
import { hashPassword } from '../../../../shared/utils/password_utils.js';
let SeedReviewerUseCase = class SeedReviewerUseCase {
    _userRepository;
    _counterRepository;
    constructor(_userRepository, _counterRepository) {
        this._userRepository = _userRepository;
        this._counterRepository = _counterRepository;
    }
    async execute({ name, email, password, }) {
        const normalizedEmail = email.toLowerCase();
        const existingUser = await this._userRepository.findOne({ email: normalizedEmail });
        if (existingUser) {
            return false;
        }
        const passwordHash = await hashPassword(password);
        const userUUID = await this._counterRepository.createNextUniqueId(CounterRepositoryKey.REVIEWER);
        await this._userRepository.create({
            userUUID,
            name,
            email: normalizedEmail,
            passwordHash,
            role: Role.REVIEWER,
        });
        return true;
    }
};
SeedReviewerUseCase = __decorate([
    injectable(),
    __param(0, inject('IUserRepository')),
    __param(1, inject('ICounterRepository')),
    __metadata("design:paramtypes", [Object, Object])
], SeedReviewerUseCase);
export { SeedReviewerUseCase };
//# sourceMappingURL=seed_reviewer_usecase.js.map