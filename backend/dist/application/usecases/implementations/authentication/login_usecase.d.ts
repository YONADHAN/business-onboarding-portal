import type { ILoginUserUseCase } from '../../interfaces/authentication/login_usecase_interface.js';
import type { ILoginFactory } from '../../../factories/authentication/login_factory.interface.js';
import type { LoginUseCaseRequestDTO, LoginUseCaseResponseDTO } from '../../../dtos/authentication/login_usecase_dto.js';
export declare class LoginUserUseCase implements ILoginUserUseCase {
    private _loginFactory;
    constructor(_loginFactory: ILoginFactory);
    execute(data: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO>;
}
//# sourceMappingURL=login_usecase.d.ts.map