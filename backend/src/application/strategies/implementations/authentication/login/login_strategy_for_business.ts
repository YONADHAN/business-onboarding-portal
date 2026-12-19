import { inject, injectable } from 'tsyringe';
import type { IUserRepository } from '../../../../../domain/repositories/authentication/user_repository.interface.js';
import { Role } from '../../../../../shared/constants/enum.js';
import { CustomError } from '../../../../../shared/error/customErrorHandler.js';
import {
  ERROR_MESSAGES,
  HTTP_STATUS_CODE,
} from '../../../../../shared/constants/constants.js';
import { comparePassword } from '../../../../../shared/utils/password_utils.js';
import type {
  LoginUseCaseRequestDTO,
  LoginUseCaseResponseDTO,
} from '../../../../dtos/authentication/login_usecase_dto.js';
import { mapLoginResponse } from '../../../../usecases/mapper/auth/login_usecase_response_mapper.js';
import type { IBusinessLoginStrategy } from '../../../interfaces/authentication/login_strategy_for_business.interface.js';

@injectable()
export class BusinessLoginStrategy implements IBusinessLoginStrategy {
  constructor(
    @inject('IUserRepository')
    private _userRepository: IUserRepository,
  ) { }

  async login({
    email,
    password,
  }: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO> {
    const user = await this._userRepository.findOne({
      email: email.toLowerCase(),
      role: Role.BUSINESS,
    });
    if (!user) {
      throw new CustomError(
        ERROR_MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS_CODE.NOT_FOUND,
      );
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new CustomError(
        ERROR_MESSAGES.PASSWORD_IS_WRONG,
        HTTP_STATUS_CODE.BAD_REQUEST,
      );
    }

    return mapLoginResponse(user);
  }
}
