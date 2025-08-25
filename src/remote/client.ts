import { ApiError, ApiRequestOptions } from '@/types';
import { isApiError } from '@/lib/api-error';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

class HttpClient {
  private baseURL: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
  }

  private async request<T>(
    endpoint: string,
    options: ApiRequestOptions = {}
  ): Promise<T> {
    const { method = 'GET', headers = {}, body, params, signal } = options;

    // URL 구성
    let url = `${this.baseURL}${endpoint}`;
    if (params && Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => searchParams.append(key, String(v)));
          } else {
            searchParams.append(key, String(value));
          }
        }
      });
      url += `?${searchParams.toString()}`;
    }

    // 요청 옵션
    const requestOptions: RequestInit = {
      method,
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
      signal,
    };

    // 요청 본문
    if (body && method !== 'GET') {
      requestOptions.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, requestOptions);
      const data = await response.json();

      // 에러 응답 처리
      if (!response.ok) {
        if (isApiError(data)) {
          throw data;
        }
        throw {
          error: {
            code: 'HTTP_ERROR',
            message: `HTTP ${response.status}: ${response.statusText}`,
            details: data,
          },
          timestamp: new Date().toISOString(),
          path: endpoint,
        } as ApiError;
      }

      return data;
    } catch (error) {
      // 네트워크 에러
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw {
          error: {
            code: 'NETWORK_ERROR',
            message: '네트워크 연결을 확인해주세요.',
            details: error,
          },
          timestamp: new Date().toISOString(),
          path: endpoint,
        } as ApiError;
      }

      // 이미 ApiError인 경우
      if (isApiError(error)) {
        throw error;
      }

      // 기타 에러
      throw {
        error: {
          code: 'UNKNOWN_ERROR',
          message: '요청 처리 중 오류가 발생했습니다.',
          details: error,
        },
        timestamp: new Date().toISOString(),
        path: endpoint,
      } as ApiError;
    }
  }

  async get<T>(endpoint: string, params?: Record<string, any>, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET', params });
  }

  async post<T>(endpoint: string, body?: any, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'POST', body });
  }

  async put<T>(endpoint: string, body?: any, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'PUT', body });
  }

  async delete<T>(endpoint: string, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }

  async patch<T>(endpoint: string, body?: any, options?: ApiRequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'PATCH', body });
  }
}

// 싱글톤 인스턴스
export const httpClient = new HttpClient();

// 타입 안전한 API 호출 함수들
export const api = {
  products: {
    list: (params?: Record<string, any>) => 
      httpClient.get('/products', params),
    
    getById: (id: string) => 
      httpClient.get(`/products/${id}`),
    
    compare: (productIds: string[]) => 
      httpClient.post('/products/compare', { productIds }),
  },
  
  filters: {
    getMetadata: () => 
      httpClient.get('/filters/metadata'),
  },
};
