import { inject, injectable } from 'tsyringe';
import type { ILoginUserUseCase } from '../../interfaces/authentication/login_usecase_interface.js';
import type { ILoginFactory } from '../../../factories/authentication/login_factory.interface.js';
import type {
  LoginUseCaseRequestDTO,
  LoginUseCaseResponseDTO,
} from '../../../dtos/authentication/login_usecase_dto.js';

@injectable()
export class LoginUserUseCase implements ILoginUserUseCase {
  constructor(
    @inject('ILoginFactory')
    private _loginFactory: ILoginFactory,
  ) { }

  async execute(data: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO> {
    return this._loginFactory.getStrategy(data.role).login(data);
  }
}
