import { injectable, inject } from 'tsyringe';
import type { IUserRepository } from '../../../../domain/repositories/authentication/user_repository.interface.js';
import { CustomError } from '../../../../shared/error/customErrorHandler.js';
import {
  CounterRepositoryKey,
  ERROR_MESSAGES,
  HTTP_STATUS_CODE,
} from '../../../../shared/constants/constants.js';

import type { IRegisterUserUseCase } from '../../interfaces/authentication/register_usecase_interface.js';
import { hashPassword } from '../../../../shared/utils/password_utils.js';
import type { Role } from '../../../../shared/constants/enum.js';
import type { ICounterRepository } from '../../../../domain/repositories/application/counter_repository.interface.js';
import type { RegisterUseCaseRequestDTO } from '../../../dtos/authentication/register_useccase_dto.js';
import type { IVerifiedEmailRepository } from '../../../../domain/repositories/authentication/verified_email_repository.interface.js';

@injectable()
export class RegisterUserUseCase implements IRegisterUserUseCase {
  constructor(
    @inject('IUserRepository')
    private _userRepository: IUserRepository,
    @inject('ICounterRepository')
    private _counterRepository: ICounterRepository,
    @inject('IVerifiedEmailRepository')
    private _verifiedEmailRepository: IVerifiedEmailRepository,
  ) { }

  async execute({
    name,
    email,
    password,
    confirmPassword,
  }: RegisterUseCaseRequestDTO): Promise<void> {
    if (confirmPassword.trim() !== password.trim()) {
      throw new CustomError(
        ERROR_MESSAGES.PASSWORD_NOT_MATCH,
        HTTP_STATUS_CODE.CONFLICT,
      );
    }
    const isExistingUser = await this._userRepository.findOne({ email :email.toLowerCase()});
    if (isExistingUser) {
      throw new CustomError(
        ERROR_MESSAGES.USER_ALREADY_EXISTS,
        HTTP_STATUS_CODE.METHOD_NOT_ALLOWED,
      );
    }
    const verifiedEmail =
      await this._verifiedEmailRepository.findOne({
        email: email.toLowerCase(),
      });

    if (!verifiedEmail) {
      throw new CustomError(
        ERROR_MESSAGES.EMAIL_NOT_VERIFIED,
        HTTP_STATUS_CODE.UNAUTHORIZED,
      );
    }
    const passwordHash = await hashPassword(password);
    const userUUID = await this._counterRepository.createNextUniqueId(
      CounterRepositoryKey.USER,
    );
    const dataToSave = {
      userUUID,
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: 'business' as Role,
    };

    await this._userRepository.create(dataToSave);
  }
}