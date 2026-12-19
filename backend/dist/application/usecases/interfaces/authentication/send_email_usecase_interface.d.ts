import type { ISendOtpEmailUseCaseRequestDTO } from "../../../dtos/authentication/send_otp_email_usecase_dto.js";
export interface ISendOtpEmailUseCase {
    execute(data: ISendOtpEmailUseCaseRequestDTO): Promise<void>;
}
//# sourceMappingURL=send_email_usecase_interface.d.ts.map