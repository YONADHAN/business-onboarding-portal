import type { IUserRepository } from '../../../../../domain/repositories/authentication/user_repository.interface.js';
import type { LoginUseCaseRequestDTO, LoginUseCaseResponseDTO } from '../../../../dtos/authentication/login_usecase_dto.js';
import type { IBusinessLoginStrategy } from '../../../interfaces/authentication/login_strategy_for_business.interface.js';
export declare class BusinessLoginStrategy implements IBusinessLoginStrategy {
    private _userRepository;
    constructor(_userRepository: IUserRepository);
    login({ email, password, }: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO>;
}
//# sourceMappingURL=login_strategy_for_business.d.ts.map