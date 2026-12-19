export interface ApiMessageResponse {
  success: boolean;
  message: string;
}

export interface ApiResponse<T> extends ApiMessageResponse {
  data: T;
}

export interface ApiError {
  status: 'error';
  message: string;
}
