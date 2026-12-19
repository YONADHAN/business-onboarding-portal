import type { AxiosInstance } from 'axios';
import { axiosClient } from '@/api/axiosClient';
import { ENDPOINTS } from '@/api/endpoints';
import type {
  LoginRequest,
  RegisterRequest,
  SendOtpRequest,
  VerifyOtpRequest,
} from '@/contracts/authentication/auth.request';
import type {
  LoginResponse,
  LogoutResponse,
  RefreshResponse,
  RegisterResponse,
  SendOtpResponse,
  VerifyOtpResponse,
} from '@/contracts/authentication/auth.response';

export interface IAuthService {
  sendOtp(payload: SendOtpRequest): Promise<SendOtpResponse>;
  verifyOtp(payload: VerifyOtpRequest): Promise<VerifyOtpResponse>;
  register(payload: RegisterRequest): Promise<RegisterResponse>;
  login(payload: LoginRequest): Promise<LoginResponse>;
  logout(): Promise<LogoutResponse>;
  refresh(): Promise<RefreshResponse>;
}

class AuthService implements IAuthService {
  private readonly http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async sendOtp(payload: SendOtpRequest): Promise<SendOtpResponse> {
    const response = await this.http.post<SendOtpResponse>(ENDPOINTS.AUTH.SEND_OTP, payload);
    return response.data;
  }

  async verifyOtp(payload: VerifyOtpRequest): Promise<VerifyOtpResponse> {
    const response = await this.http.post<VerifyOtpResponse>(ENDPOINTS.AUTH.VERIFY_OTP, payload);
    return response.data;
  }

  async register(payload: RegisterRequest): Promise<RegisterResponse> {
    const response = await this.http.post<RegisterResponse>(ENDPOINTS.AUTH.REGISTER, payload);
    return response.data;
  }

  async login(payload: LoginRequest): Promise<LoginResponse> {
    const response = await this.http.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, payload);
    return response.data;
  }

  async logout(): Promise<LogoutResponse> {
    const response = await this.http.post<LogoutResponse>(ENDPOINTS.AUTH.LOGOUT);
    return response.data;
  }

  async refresh(): Promise<RefreshResponse> {
    const response = await this.http.post<RefreshResponse>(ENDPOINTS.AUTH.REFRESH);
    return response.data;
  }
}

export const authService: IAuthService = new AuthService(axiosClient);
