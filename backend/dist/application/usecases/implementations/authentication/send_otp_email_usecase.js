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
import { HTTP_STATUS_CODE, ERROR_MESSAGES } from '../../../../shared/constants/constants.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
let SendOtpEmailUseCase = class SendOtpEmailUseCase {
    _emailService;
    _otpRepository;
    constructor(_emailService, _otpRepository) {
        this._emailService = _emailService;
        this._otpRepository = _otpRepository;
    }
    async execute(data) {
        const { email } = data;
        if (!email.trim()) {
            throw new CustomError(ERROR_MESSAGES.EMAIL_REQUIRED, HTTP_STATUS_CODE.BAD_REQUEST);
        }
        const otpCooldown = 2 * 60 * 1000;
        const latestOtp = await this._otpRepository.findLatestOtp(email.toLowerCase());
        if (latestOtp) {
            const now = Date.now();
            const expiresAt = new Date(latestOtp.expiresAt).getTime();
            if (expiresAt > now) {
                throw new CustomError(ERROR_MESSAGES.OTP_ALREADY_SENT, HTTP_STATUS_CODE.TOO_MANY_REQUESTS);
            }
        }
        const otp = await this._emailService.generateOtp();
        await this._otpRepository.create({
            email: email.toLowerCase(),
            otp,
            expiresAt: new Date(Date.now() + otpCooldown),
        });
        await this._emailService.sendOtpEmail(email, 'Your OTP Code', otp);
    }
};
SendOtpEmailUseCase = __decorate([
    injectable(),
    __param(0, inject('IEmailService')),
    __param(1, inject('IOtpRepository')),
    __metadata("design:paramtypes", [Object, Object])
], SendOtpEmailUseCase);
export { SendOtpEmailUseCase };
//# sourceMappingURL=send_otp_email_usecase.js.map