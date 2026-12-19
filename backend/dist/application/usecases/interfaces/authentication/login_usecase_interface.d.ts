import type { LoginUseCaseRequestDTO, LoginUseCaseResponseDTO } from "../../../dtos/authentication/login_usecase_dto.js";
export interface ILoginUserUseCase {
    execute(data: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO>;
}
//# sourceMappingURL=login_usecase_interface.d.ts.map