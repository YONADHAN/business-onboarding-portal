import type { Request, Response } from 'express';
import type { IAuthController } from '../../domain/controller/auth_controller.interface.js';
import type { ISendOtpEmailUseCase } from '../../application/usecases/interfaces/authentication/send_email_usecase_interface.js';
import type { IVerifyOtpUseCase } from '../../application/usecases/interfaces/authentication/verify_otp_interface.js';
import type { IRegisterUserUseCase } from '../../application/usecases/interfaces/authentication/register_usecase_interface.js';
import type { ILoginUserUseCase } from '../../application/usecases/interfaces/authentication/login_usecase_interface.js';
export declare class AuthController implements IAuthController {
    private _sendOtpEmailUseCase;
    private _verifyOtpUseCase;
    private _registerUserUseCase;
    private _loginUserUseCase;
    constructor(_sendOtpEmailUseCase: ISendOtpEmailUseCase, _verifyOtpUseCase: IVerifyOtpUseCase, _registerUserUseCase: IRegisterUserUseCase, _loginUserUseCase: ILoginUserUseCase);
    sendOtpEmail(req: Request, res: Response): Promise<void>;
    verifyOtp(req: Request, res: Response): Promise<void>;
    registerUser(req: Request, res: Response): Promise<void>;
    loginUser(req: Request, res: Response): Promise<void>;
    refreshToken(req: Request, res: Response): Promise<void>;
    logoutUser(_req: Request, res: Response): Promise<void>;
    private issueTokens;
    private clearTokens;
}
//# sourceMappingURL=auth_controller.d.ts.map