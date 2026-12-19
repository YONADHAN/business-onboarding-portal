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
import { CustomError } from '../../shared/error/customErrorHandler.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE, SUCCESS_MESSAGES } from '../../shared/constants/constants.js';
import { registrationValidationSchema } from '../validation/authentication/registration_validation_schema.js';
import { loginValidationSchema } from '../validation/authentication/login_validation_schema.js';
import { sendOtpValidationSchema } from '../validation/authentication/send_otp_validation_schema.js';
import { verifyOtpValidationSchema } from '../validation/authentication/verify_otp_validation_schema.js';
import { generateJwtToken, verifyJwtToken, } from '../../shared/utils/jwt_token_utils.js';
import { ClearAccessTokenCookie, ClearRefreshTokenCookie, GetRefreshTokenFromCookie, SaveAccessTokenInCookie, SaveRefreshTokenInCookie, } from '../../shared/utils/cookie_helper.js';
import { config } from '../../shared/config/env.validation.js';
let AuthController = class AuthController {
    _sendOtpEmailUseCase;
    _verifyOtpUseCase;
    _registerUserUseCase;
    _loginUserUseCase;
    constructor(_sendOtpEmailUseCase, _verifyOtpUseCase, _registerUserUseCase, _loginUserUseCase) {
        this._sendOtpEmailUseCase = _sendOtpEmailUseCase;
        this._verifyOtpUseCase = _verifyOtpUseCase;
        this._registerUserUseCase = _registerUserUseCase;
        this._loginUserUseCase = _loginUserUseCase;
    }
    async sendOtpEmail(req, res) {
        const validatedData = sendOtpValidationSchema.parse(req.body);
        await this._sendOtpEmailUseCase.execute(validatedData);
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.OTP_SENT,
        });
    }
    async verifyOtp(req, res) {
        const validatedData = verifyOtpValidationSchema.parse(req.body);
        await this._verifyOtpUseCase.execute(validatedData);
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.OTP_VERIFIED,
        });
    }
    async registerUser(req, res) {
        const validatedData = registrationValidationSchema.parse(req.body);
        await this._registerUserUseCase.execute(validatedData);
        res.status(HTTP_STATUS_CODE.CREATED).json({
            success: true,
            message: SUCCESS_MESSAGES.USER_REGISTERED,
        });
    }
    async loginUser(req, res) {
        const validatedData = loginValidationSchema.parse(req.body);
        const user = await this._loginUserUseCase.execute(validatedData);
        this.issueTokens(res, {
            userId: user.userId,
            userUUID: user.userUUID,
            email: user.email,
            name: user.name,
            role: user.role,
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.USER_LOGGED_IN,
            data: {
                name: user.name,
                userUUID: user.userUUID,
                email: user.email,
                role: user.role,
            },
        });
    }
    async refreshToken(req, res) {
        const refreshToken = GetRefreshTokenFromCookie(req);
        if (!refreshToken) {
            this.clearTokens(res);
            throw new CustomError(ERROR_MESSAGES.REFRESH_TOKEN_MISSING, HTTP_STATUS_CODE.UNAUTHORIZED);
        }
        const decoded = verifyJwtToken(refreshToken, config.jwt.refreshTokenSecret);
        if (decoded === null) {
            this.clearTokens(res);
            throw new CustomError(ERROR_MESSAGES.INVALID_REFRESH_TOKEN, HTTP_STATUS_CODE.UNAUTHORIZED);
        }
        this.issueTokens(res, {
            userId: decoded.userId,
            userUUID: decoded.userUUID,
            email: decoded.email,
            name: decoded.name,
            role: decoded.role,
        });
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.TOKEN_REFRESHED,
        });
    }
    async logoutUser(_req, res) {
        this.clearTokens(res);
        res.status(HTTP_STATUS_CODE.OK).json({
            success: true,
            message: SUCCESS_MESSAGES.USER_LOGGED_OUT,
        });
    }
    issueTokens(res, payload) {
        const accessToken = generateJwtToken(payload, config.jwt.accessTokenSecret, config.jwt.accessTokenExpiresIn);
        const refreshToken = generateJwtToken(payload, config.jwt.refreshTokenSecret, config.jwt.refreshTokenExpiresIn);
        SaveAccessTokenInCookie(res, accessToken);
        SaveRefreshTokenInCookie(res, refreshToken);
    }
    clearTokens(res) {
        ClearAccessTokenCookie(res);
        ClearRefreshTokenCookie(res);
    }
};
AuthController = __decorate([
    injectable(),
    __param(0, inject('ISendOtpEmailUseCase')),
    __param(1, inject('IVerifyOtpUseCase')),
    __param(2, inject('IRegisterUserUseCase')),
    __param(3, inject('ILoginUserUseCase')),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth_controller.js.map