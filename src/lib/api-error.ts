import { ApiError } from '@/types';

export class ApiException extends Error {
  public readonly code: string;
  public readonly details?: any;
  public readonly timestamp: string;
  public readonly path: string;

  constructor(
    message: string,
    code: string = 'UNKNOWN_ERROR',
    details?: any,
    path: string = ''
  ) {
    super(message);
    this.name = 'ApiException';
    this.code = code;
    this.details = details;
    this.timestamp = new Date().toISOString();
    this.path = path;
  }

  toJSON(): ApiError {
    return {
      error: {
        code: this.code,
        message: this.message,
        details: this.details,
      },
      timestamp: this.timestamp,
      path: this.path,
    };
  }
}

// 공통 에러 코드
export const ErrorCodes = {
  // 일반 에러
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  
  // 제품 관련 에러
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  INVALID_PRODUCT_ID: 'INVALID_PRODUCT_ID',
  
  // 비교 관련 에러
  COMPARE_MIN_PRODUCTS: 'COMPARE_MIN_PRODUCTS',
  COMPARE_MAX_PRODUCTS: 'COMPARE_MAX_PRODUCTS',
  
  // 필터 관련 에러
  INVALID_FILTER_PARAMS: 'INVALID_FILTER_PARAMS',
  INVALID_SORT_OPTION: 'INVALID_SORT_OPTION',
  
  // 네트워크 에러
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
} as const;

// 에러 처리 헬퍼
export function handleApiError(error: unknown): never {
  if (error instanceof ApiException) {
    throw error;
  }

  if (error instanceof Error) {
    throw new ApiException(
      error.message,
      ErrorCodes.UNKNOWN_ERROR,
      { originalError: error.name }
    );
  }

  throw new ApiException(
    '알 수 없는 오류가 발생했습니다.',
    ErrorCodes.UNKNOWN_ERROR,
    { error }
  );
}

// API 응답 에러 체크
export function isApiError(response: any): response is ApiError {
  return (
    response &&
    typeof response === 'object' &&
    'error' in response &&
    'timestamp' in response &&
    'path' in response
  );
}
