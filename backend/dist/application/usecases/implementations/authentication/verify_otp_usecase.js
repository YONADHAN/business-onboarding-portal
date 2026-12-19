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
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE, } from "../../../../shared/constants/constants.js";
let VerifyOtpUseCase = class VerifyOtpUseCase {
    _otpRepository;
    _verifiedEmailRepository;
    constructor(_otpRepository, _verifiedEmailRepository) {
        this._otpRepository = _otpRepository;
        this._verifiedEmailRepository = _verifiedEmailRepository;
    }
    async execute({ otp, email, }) {
        if (!otp.trim() || !email.trim()) {
            throw new CustomError(ERROR_MESSAGES.CREDENTIALS_NOT_SEND, HTTP_STATUS_CODE.BAD_REQUEST);
        }
        const latestOtp = await this._otpRepository.findLatestOtp(email.toLowerCase());
        if (!latestOtp) {
            throw new CustomError(ERROR_MESSAGES.OTP_ABSENT, HTTP_STATUS_CODE.NOT_FOUND);
        }
        const now = Date.now();
        const expiresAt = new Date(latestOtp.expiresAt).getTime();
        if (now > expiresAt) {
            throw new CustomError(ERROR_MESSAGES.OTP_EXPIRED, HTTP_STATUS_CODE.GONE);
        }
        if (latestOtp.otp !== otp) {
            throw new CustomError(ERROR_MESSAGES.OTP_NOT_MATCH, HTTP_STATUS_CODE.CONFLICT);
        }
        await this._verifiedEmailRepository.delete({
            email: email.toLowerCase(),
        });
        await this._verifiedEmailRepository.create({
            email: email.toLowerCase(),
            expiresAt: new Date(Date.now() + 10 * 60 * 1000),
        });
        await this._otpRepository.delete({
            email: email.toLowerCase(),
        });
        return {
            verified: true,
        };
    }
};
VerifyOtpUseCase = __decorate([
    injectable(),
    __param(0, inject('IOtpRepository')),
    __param(1, inject('IVerifiedEmailRepository')),
    __metadata("design:paramtypes", [Object, Object])
], VerifyOtpUseCase);
export { VerifyOtpUseCase };
//# sourceMappingURL=verify_otp_usecase.js.map