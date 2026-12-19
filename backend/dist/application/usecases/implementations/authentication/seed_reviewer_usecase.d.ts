import type { ISeedReviewerUseCase } from '../../interfaces/authentication/seed_reviewer_usecase_interface.js';
import type { IUserRepository } from '../../../../domain/repositories/authentication/user_repository.interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { SeedReviewerUseCaseRequestDTO } from '../../../dtos/authentication/seed_reviewer_usecase_dto.js';
export declare class SeedReviewerUseCase implements ISeedReviewerUseCase {
    private _userRepository;
    private _counterRepository;
    constructor(_userRepository: IUserRepository, _counterRepository: ICounterRepository);
    execute({ name, email, password, }: SeedReviewerUseCaseRequestDTO): Promise<boolean>;
}
//# sourceMappingURL=seed_reviewer_usecase.d.ts.map