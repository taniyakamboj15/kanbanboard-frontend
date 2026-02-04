import { AxiosError } from 'axios';
import toast from 'react-hot-toast';

export enum ErrorType {
  NETWORK = 'NETWORK',
  AUTHENTICATION = 'AUTHENTICATION',
  AUTHORIZATION = 'AUTHORIZATION',
  VALIDATION = 'VALIDATION',
  NOT_FOUND = 'NOT_FOUND',
  SERVER = 'SERVER',
  UNKNOWN = 'UNKNOWN',
}

export interface AppError {
  type: ErrorType;
  message: string;
  originalError?: unknown;
  statusCode?: number;
  details?: Record<string, unknown>;
}

const ERROR_MESSAGES: Record<ErrorType, string> = {
  [ErrorType.NETWORK]: 'Network error. Please check your internet connection.',
  [ErrorType.AUTHENTICATION]: 'Authentication failed. Please login again.',
  [ErrorType.AUTHORIZATION]: 'You do not have permission to perform this action.',
  [ErrorType.VALIDATION]: 'Please check your input and try again.',
  [ErrorType.NOT_FOUND]: 'The requested resource was not found.',
  [ErrorType.SERVER]: 'Server error. Please try again later.',
  [ErrorType.UNKNOWN]: 'An unexpected error occurred.',
};

export class ErrorHandler {
  static parseError(error: unknown): AppError {
    if (error instanceof AxiosError) {
      return this.parseAxiosError(error);
    }

    if (error instanceof Error) {
      return {
        type: ErrorType.UNKNOWN,
        message: error.message || ERROR_MESSAGES[ErrorType.UNKNOWN],
        originalError: error,
      };
    }

    return {
      type: ErrorType.UNKNOWN,
      message: ERROR_MESSAGES[ErrorType.UNKNOWN],
      originalError: error,
    };
  }

  private static parseAxiosError(error: AxiosError): AppError {
    if (!error.response) {
      return {
        type: ErrorType.NETWORK,
        message: ERROR_MESSAGES[ErrorType.NETWORK],
        originalError: error,
      };
    }

    const { status, data } = error.response;
    const errorData = data as { message?: string; errors?: unknown };

    switch (status) {
      case 400:
        return {
          type: ErrorType.VALIDATION,
          message: errorData?.message || ERROR_MESSAGES[ErrorType.VALIDATION],
          statusCode: status,
          details: errorData?.errors as Record<string, unknown>,
          originalError: error,
        };

      case 401:
        return {
          type: ErrorType.AUTHENTICATION,
          message: errorData?.message || ERROR_MESSAGES[ErrorType.AUTHENTICATION],
          statusCode: status,
          originalError: error,
        };

      case 403:
        return {
          type: ErrorType.AUTHORIZATION,
          message: errorData?.message || ERROR_MESSAGES[ErrorType.AUTHORIZATION],
          statusCode: status,
          originalError: error,
        };

      case 404:
        return {
          type: ErrorType.NOT_FOUND,
          message: errorData?.message || ERROR_MESSAGES[ErrorType.NOT_FOUND],
          statusCode: status,
          originalError: error,
        };

      case 500:
      case 502:
      case 503:
      case 504:
        return {
          type: ErrorType.SERVER,
          message: errorData?.message || ERROR_MESSAGES[ErrorType.SERVER],
          statusCode: status,
          originalError: error,
        };

      default:
        return {
          type: ErrorType.UNKNOWN,
          message: errorData?.message || ERROR_MESSAGES[ErrorType.UNKNOWN],
          statusCode: status,
          originalError: error,
        };
    }
  }

  static handleError(error: unknown, showToast = true): AppError {
    const appError = this.parseError(error);

    if (showToast) {
      this.showErrorToast(appError);
    }

    return appError;
  }

  private static showErrorToast(error: AppError): void {
    switch (error.type) {
      case ErrorType.NETWORK:
        toast.error(error.message, {
          duration: 4000,
          icon: '🌐',
        });
        break;

      case ErrorType.AUTHENTICATION:
        toast.error(error.message, {
          duration: 5000,
          icon: '🔒',
        });
        break;

      case ErrorType.VALIDATION:
        toast.error(error.message, {
          duration: 4000,
          icon: '⚠️',
        });
        break;

      case ErrorType.SERVER:
        toast.error(error.message, {
          duration: 5000,
          icon: '🔧',
        });
        break;

      default:
        toast.error(error.message, {
          duration: 4000,
        });
    }
  }

  static getErrorMessage(error: unknown): string {
    const appError = this.parseError(error);
    return appError.message;
  }
}

export const handleApiError = (error: unknown, showToast = true): AppError => {
  return ErrorHandler.handleError(error, showToast);
};
