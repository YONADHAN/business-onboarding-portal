import type { ISendOtpEmailUseCaseRequestDTO } from "../../../dtos/authentication/send_otp_email_usecase_dto.js";

export interface ISendOtpEmailUseCase {
  execute(data: ISendOtpEmailUseCaseRequestDTO): Promise<void>;
}