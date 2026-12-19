import type { ApiMessageResponse, ApiResponse } from '@/types/api';
import type { Role } from '@/types/auth';

export interface LoginResponseData {
  name: string;
  userUUID: string;
  email: string;
  role: Role;
}

export type SendOtpResponse = ApiMessageResponse;
export type VerifyOtpResponse = ApiMessageResponse;
export type RegisterResponse = ApiMessageResponse;
export type LoginResponse = ApiResponse<LoginResponseData>;
export type RefreshResponse = ApiMessageResponse;
export type LogoutResponse = ApiMessageResponse;
