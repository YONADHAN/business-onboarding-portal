import type {
  LoginUseCaseRequestDTO,
  LoginUseCaseResponseDTO,
} from '../../../dtos/authentication/login_usecase_dto.js';

export interface ILoginStrategy {
  login(data: LoginUseCaseRequestDTO): Promise<LoginUseCaseResponseDTO>;
}
