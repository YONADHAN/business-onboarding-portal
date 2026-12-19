import type { Role } from '../../../shared/constants/enum.js';
export interface LoginUseCaseRequestDTO {
    email: string;
    password: string;
    role: string;
}
export interface LoginUseCaseResponseDTO {
    userId: string;
    userUUID: string;
    name: string;
    email: string;
    role: Role;
}
//# sourceMappingURL=login_usecase_dto.d.ts.map