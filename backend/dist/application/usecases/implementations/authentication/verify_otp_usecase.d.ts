import type { IOtpRepository } from '../../../../domain/repositories/authentication/otp_repository.interface.js';
import type { IVerifyOtpUseCase } from '../../interfaces/authentication/verify_otp_interface.js';
import type { IVerifyOtpUseCaseRequestDTO, IVerifyOtpUseCaseResponseDTO } from "../../../dtos/authentication/verify_otp_dto.js";
import type { IVerifiedEmailRepository } from '../../../../domain/repositories/authentication/verified_email_repository.interface.js';
export declare class VerifyOtpUseCase implements IVerifyOtpUseCase {
    private _otpRepository;
    private _verifiedEmailRepository;
    constructor(_otpRepository: IOtpRepository, _verifiedEmailRepository: IVerifiedEmailRepository);
    execute({ otp, email, }: IVerifyOtpUseCaseRequestDTO): Promise<IVerifyOtpUseCaseResponseDTO>;
}
//# sourceMappingURL=verify_otp_usecase.d.ts.map