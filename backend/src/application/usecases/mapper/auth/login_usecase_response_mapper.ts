import type { IUserEntity } from '../../../../domain/models/user_entity.js';
import type { LoginUseCaseResponseDTO } from '../../../dtos/authentication/login_usecase_dto.js';

export const mapLoginResponse = (user: IUserEntity): LoginUseCaseResponseDTO => ({
  userId: String(user._id),
  userUUID: user.userUUID,
  name: user.name,
  email: user.email,
  role: user.role,
});
