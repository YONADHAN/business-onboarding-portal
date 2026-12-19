import type { RegisterUseCaseRequestDTO } from "../../../dtos/authentication/register_useccase_dto.js";
export interface IRegisterUserUseCase {
    execute(data: RegisterUseCaseRequestDTO): Promise<void>;
}
//# sourceMappingURL=register_usecase_interface.d.ts.map