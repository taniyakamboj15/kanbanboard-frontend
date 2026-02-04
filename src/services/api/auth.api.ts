import { apiClient } from './client';
import { ApiResponse, User } from './types';
import { AxiosResponse } from 'axios';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  message: string;
}

export interface ResetPasswordInput {
  email: string;
  otp: string;
  newPassword: string;
}

export const authApi = {
  register: async (data: RegisterInput): Promise<AxiosResponse<ApiResponse<AuthResponse>>> => {
    return apiClient.post('/auth/signup', data);
  },

  login: async (data: LoginInput): Promise<AxiosResponse<ApiResponse<AuthResponse>>> => {
    return apiClient.post('/auth/login', data);
  },

  logout: async (): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.post('/auth/logout');
  },

  getCurrentUser: async (): Promise<AxiosResponse<ApiResponse<{ user: User }>>> => {
    return apiClient.get('/auth/me');
  },

  refreshToken: async (): Promise<AxiosResponse<ApiResponse<{ message: string }>>> => {
    return apiClient.post('/auth/refresh');
  },

  forgotPassword: async (email: string): Promise<AxiosResponse<ApiResponse<void>>> => {
    return apiClient.post('/auth/forgot-password', { email });
  },

  verifyEmail: async (email: string, otp: string): Promise<AxiosResponse<ApiResponse<void>>> => {
    return apiClient.post('/auth/verify-email', { email, otp });
  },

  verifyResetOTP: async (email: string, otp: string): Promise<AxiosResponse<ApiResponse<void>>> => {
    return apiClient.post('/auth/verify-reset-otp', { email, otp });
  },

  resetPassword: async (data: ResetPasswordInput): Promise<AxiosResponse<ApiResponse<void>>> => {
    return apiClient.post('/auth/reset-password', data);
  },
};
