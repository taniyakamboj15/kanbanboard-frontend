import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export interface RetryConfig {
  retries: number;
  retryDelay: number;
  retryCondition?: (error: AxiosError) => boolean;
}

const defaultRetryConfig: RetryConfig = {
  retries: 3,
  retryDelay: 1000,
  retryCondition: (error: AxiosError) => {
    if (!error.response) return true;
    const status = error.response.status;
    return status >= 500 || status === 408 || status === 429;
  },
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true,
  });

  // Request interceptor removed as we use HttpOnly cookies


  client.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error: AxiosError) => {
      const config = error.config as InternalAxiosRequestConfig & { _retry?: number; _refreshRetry?: boolean };
      
      if (!config) {
        return Promise.reject(error);
      }

      // Handle 401 - Try to refresh token first
      if (error.response?.status === 401 && !config._refreshRetry) {
        const isAuthCheck = config.url?.includes('/auth/me');
        const isRefreshEndpoint = config.url?.includes('/auth/refresh');
        const isPublicPage = ['/login', '/register', '/forgot-password', '/verify-email'].some(path => 
          window.location.pathname.startsWith(path)
        );

        // Don't try to refresh on refresh endpoint itself or public pages
        if (!isRefreshEndpoint && !isPublicPage) {
          try {
            // Mark this request as having attempted refresh
            config._refreshRetry = true;
            
            // Try to refresh the token
            await client.post('/auth/refresh');
            
            // Retry the original request
            return client(config);
          } catch (refreshError) {
            // Refresh failed - redirect to login
            if (!isAuthCheck) {
              toast.error('Session expired. Please login again.');
              window.location.href = '/login';
            }
            return Promise.reject(refreshError);
          }
        } else if (!isAuthCheck && !isPublicPage) {
          // Refresh endpoint itself failed or we're already on a public page
          toast.error('Session expired. Please login again.');
          window.location.href = '/login';
        }
      }

      // Handle retries for 5xx errors
      const retryConfig = defaultRetryConfig;
      const currentRetry = config._retry || 0;

      if (
        currentRetry < retryConfig.retries &&
        retryConfig.retryCondition &&
        retryConfig.retryCondition(error)
      ) {
        config._retry = currentRetry + 1;
        const delay = retryConfig.retryDelay * Math.pow(2, currentRetry);
        
        await sleep(delay);
        return client(config);
      }

      return Promise.reject(error);
    }
  );

  return client;
};

export const apiClient = createApiClient();
