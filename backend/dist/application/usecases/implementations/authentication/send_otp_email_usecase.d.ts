import type { ISendOtpEmailUseCase } from '../../interfaces/authentication/send_email_usecase_interface.js';
import type { IEmailService } from '../../../../domain/services/email_service.interface.js';
import type { IOtpRepository } from '../../../../domain/repositories/authentication/otp_repository.interface.js';
import type { ISendOtpEmailUseCaseRequestDTO } from '../../../dtos/authentication/send_otp_email_usecase_dto.js';
export declare class SendOtpEmailUseCase implements ISendOtpEmailUseCase {
    private _emailService;
    private _otpRepository;
    constructor(_emailService: IEmailService, _otpRepository: IOtpRepository);
    execute(data: ISendOtpEmailUseCaseRequestDTO): Promise<void>;
}
//# sourceMappingURL=send_otp_email_usecase.d.ts.map