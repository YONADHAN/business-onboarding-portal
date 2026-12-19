import { inject, injectable } from 'tsyringe';
import type { Request, Response } from 'express';
import type { IAuthController } from '../../domain/controller/auth_controller.interface.js';
import { CustomError } from '../../shared/error/customErrorHandler.js';
import { ERROR_MESSAGES, HTTP_STATUS_CODE, SUCCESS_MESSAGES } from '../../shared/constants/constants.js';
import { registrationValidationSchema } from '../validation/authentication/registration_validation_schema.js';
import { loginValidationSchema } from '../validation/authentication/login_validation_schema.js';
import { sendOtpValidationSchema } from '../validation/authentication/send_otp_validation_schema.js';
import { verifyOtpValidationSchema } from '../validation/authentication/verify_otp_validation_schema.js';
import type { ISendOtpEmailUseCase } from '../../application/usecases/interfaces/authentication/send_email_usecase_interface.js';
import type { IVerifyOtpUseCase } from '../../application/usecases/interfaces/authentication/verify_otp_interface.js';
import type { IRegisterUserUseCase } from '../../application/usecases/interfaces/authentication/register_usecase_interface.js';
import type { ILoginUserUseCase } from '../../application/usecases/interfaces/authentication/login_usecase_interface.js';
import {
  generateJwtToken,
  verifyJwtToken,
} from '../../shared/utils/jwt_token_utils.js';
import {
  ClearAccessTokenCookie,
  ClearRefreshTokenCookie,
  GetRefreshTokenFromCookie,
  SaveAccessTokenInCookie,
  SaveRefreshTokenInCookie,
} from '../../shared/utils/cookie_helper.js';
import { config } from '../../shared/config/env.validation.js';
import type { Role } from '../../shared/constants/enum.js';

interface AuthTokenPayload {
  userId: string;
  userUUID: string;
  email: string;
  name: string;
  role: Role;
}

@injectable()
export class AuthController implements IAuthController {
  constructor(
    @inject('ISendOtpEmailUseCase')
    private _sendOtpEmailUseCase: ISendOtpEmailUseCase,
    @inject('IVerifyOtpUseCase')
    private _verifyOtpUseCase: IVerifyOtpUseCase,
    @inject('IRegisterUserUseCase')
    private _registerUserUseCase: IRegisterUserUseCase,
    @inject('ILoginUserUseCase')
    private _loginUserUseCase: ILoginUserUseCase,
  ) { }

  async sendOtpEmail(req: Request, res: Response): Promise<void> {
    const validatedData = sendOtpValidationSchema.parse(req.body);

    await this._sendOtpEmailUseCase.execute(validatedData);

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.OTP_SENT,
    });
  }

  async verifyOtp(req: Request, res: Response): Promise<void> {
    const validatedData = verifyOtpValidationSchema.parse(req.body);

    await this._verifyOtpUseCase.execute(validatedData);

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.OTP_VERIFIED,
    });
  }

  async registerUser(req: Request, res: Response): Promise<void> {
    const validatedData = registrationValidationSchema.parse(req.body);

    await this._registerUserUseCase.execute(validatedData);

    res.status(HTTP_STATUS_CODE.CREATED).json({
      success: true,
      message: SUCCESS_MESSAGES.USER_REGISTERED,
    });
  }

  async loginUser(req: Request, res: Response): Promise<void> {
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

  async refreshToken(req: Request, res: Response): Promise<void> {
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

  async logoutUser(_req: Request, res: Response): Promise<void> {
    this.clearTokens(res);

    res.status(HTTP_STATUS_CODE.OK).json({
      success: true,
      message: SUCCESS_MESSAGES.USER_LOGGED_OUT,
    });
  }

  private issueTokens(res: Response, payload: AuthTokenPayload): void {
    const accessToken = generateJwtToken(
      payload,
      config.jwt.accessTokenSecret,
      config.jwt.accessTokenExpiresIn,
    );
    const refreshToken = generateJwtToken(
      payload,
      config.jwt.refreshTokenSecret,
      config.jwt.refreshTokenExpiresIn,
    );

    SaveAccessTokenInCookie(res, accessToken);
    SaveRefreshTokenInCookie(res, refreshToken);
  }

  private clearTokens(res: Response): void {
    ClearAccessTokenCookie(res);
    ClearRefreshTokenCookie(res);
  }
}
