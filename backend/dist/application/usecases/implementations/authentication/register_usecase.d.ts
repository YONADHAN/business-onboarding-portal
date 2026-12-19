import type { IUserRepository } from '../../../../domain/repositories/authentication/user_repository.interface.js';
import type { IRegisterUserUseCase } from '../../interfaces/authentication/register_usecase_interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { RegisterUseCaseRequestDTO } from '../../../dtos/authentication/register_useccase_dto.js';
import type { IVerifiedEmailRepository } from '../../../../domain/repositories/authentication/verified_email_repository.interface.js';
export declare class RegisterUserUseCase implements IRegisterUserUseCase {
    private _userRepository;
    private _counterRepository;
    private _verifiedEmailRepository;
    constructor(_userRepository: IUserRepository, _counterRepository: ICounterRepository, _verifiedEmailRepository: IVerifiedEmailRepository);
    execute({ name, email, password, confirmPassword, }: RegisterUseCaseRequestDTO): Promise<void>;
}
//# sourceMappingURL=register_usecase.d.ts.map