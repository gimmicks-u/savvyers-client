import { z } from 'zod';

// API 에러 응답 스키마
export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.any().optional(),
  }),
  timestamp: z.string().datetime(),
  path: z.string(),
});

// API 성공 응답 래퍼 스키마
export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.literal(true),
    data: dataSchema,
    meta: z.object({
      timestamp: z.string().datetime(),
      version: z.string().optional(),
    }).optional(),
  });

// 페이지네이션 메타데이터 스키마
export const PaginationMetaSchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  total: z.number().int().min(0),
  totalPages: z.number().int().min(0),
  hasNext: z.boolean(),
  hasPrev: z.boolean(),
});

// 페이지네이션 응답 스키마
export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    items: z.array(itemSchema),
    pagination: PaginationMetaSchema,
  });

// 타입 추론
export type ApiError = z.infer<typeof ApiErrorSchema>;
export type PaginationMeta = z.infer<typeof PaginationMetaSchema>;

// 제네릭 타입
export type ApiResponse<T> = {
  success: true;
  data: T;
  meta?: {
    timestamp: string;
    version?: string;
  };
};

export type PaginatedResponse<T> = {
  items: T[];
  pagination: PaginationMeta;
};

// API 요청 헤더 타입
export interface ApiRequestHeaders {
  'Content-Type': string;
  'Accept': string;
  'X-Request-ID'?: string;
  'Authorization'?: string;
}

// API 요청 옵션 타입
export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Partial<ApiRequestHeaders>;
  body?: any;
  params?: Record<string, any>;
  signal?: AbortSignal;
}
