import { inject, injectable } from 'tsyringe';
import type { ISeedReviewerUseCase } from '../../interfaces/authentication/seed_reviewer_usecase_interface.js';
import type { IUserRepository } from '../../../../domain/repositories/authentication/user_repository.interface.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { SeedReviewerUseCaseRequestDTO } from '../../../dtos/authentication/seed_reviewer_usecase_dto.js';
import { CounterRepositoryKey } from '../../../../shared/constants/constants.js';
import { Role } from '../../../../shared/constants/enum.js';
import { hashPassword } from '../../../../shared/utils/password_utils.js';

@injectable()
export class SeedReviewerUseCase implements ISeedReviewerUseCase {
  constructor(
    @inject('IUserRepository')
    private _userRepository: IUserRepository,
    @inject('ICounterRepository')
    private _counterRepository: ICounterRepository,
  ) { }

  async execute({
    name,
    email,
    password,
  }: SeedReviewerUseCaseRequestDTO): Promise<boolean> {
    const normalizedEmail = email.toLowerCase();

    const existingUser = await this._userRepository.findOne({ email: normalizedEmail });
    if (existingUser) {
      return false;
    }

    const passwordHash = await hashPassword(password);
    const userUUID = await this._counterRepository.createNextUniqueId(
      CounterRepositoryKey.REVIEWER,
    );

    await this._userRepository.create({
      userUUID,
      name,
      email: normalizedEmail,
      passwordHash,
      role: Role.REVIEWER,
    });

    return true;
  }
}
