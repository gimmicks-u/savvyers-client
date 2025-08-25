// 제품 관련 타입
export * from './product';

// 필터 및 검색 관련 타입
export * from './filter';

// API 관련 타입
export * from './api';

// 공통 유틸리티 타입
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type MaybeNull<T> = T | null | undefined;

// 상태 관련 타입
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

// 폼 관련 타입
export interface FormField<T = string> {
  value: T;
  error?: string;
  touched?: boolean;
}

// 이벤트 핸들러 타입
export type ChangeHandler<T = HTMLInputElement> = (event: React.ChangeEvent<T>) => void;
export type ClickHandler = (event: React.MouseEvent<HTMLElement>) => void;
export type SubmitHandler = (event: React.FormEvent<HTMLFormElement>) => void;

// 컴포넌트 props 유틸리티 타입
export type PropsWithClassName<P = {}> = P & {
  className?: string;
};

export type PropsWithChildren<P = {}> = P & {
  children?: React.ReactNode;
};
