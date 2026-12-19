import type { IUserRepository } from '../../../../../domain/repositories/authentication/user_repository.interface.js';
import type { LoginUseCaseRequestDTO, LoginUseCaseResponseDTO } from '../../../../dtos/authentication/login_usecase_dto.js';
import type { IReviewerLoginStrategy } from '../../../interfaces/authentication/login_strategy_for_reviewer.interface.js';
export declare class ReviewerLoginStrategy implements IReviewerLoginStrategy {
    private _userRepository;
    constructor(_userRepository: IUserRepository);
    login({ email, password, }: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO>;
}
//# sourceMappingURL=login_stategy_for_reviewer.d.ts.map