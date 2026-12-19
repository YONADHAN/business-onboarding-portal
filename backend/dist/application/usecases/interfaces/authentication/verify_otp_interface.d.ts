import type { IVerifyOtpUseCaseRequestDTO, IVerifyOtpUseCaseResponseDTO } from "../../../dtos/authentication/verify_otp_dto.js";
export interface IVerifyOtpUseCase {
    execute(data: IVerifyOtpUseCaseRequestDTO): Promise<IVerifyOtpUseCaseResponseDTO>;
}
//# sourceMappingURL=verify_otp_interface.d.ts.map