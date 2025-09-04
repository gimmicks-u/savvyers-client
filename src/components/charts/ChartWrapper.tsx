'use client';

import { ReactNode, useEffect, useState } from 'react';

interface ChartWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export default function ChartWrapper({
  children,
  fallback,
}: ChartWrapperProps) {
  const [isClient, setIsClient] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // 클라이언트 환경 확인
    if (typeof window !== 'undefined') {
      setIsClient(true);
    }
  }, []);

  // 에러 바운더리 역할
  useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      if (
        error.message.includes('createSelector') ||
        error.message.includes('recharts')
      ) {
        console.warn('Recharts error caught:', error);
        setHasError(true);
        error.preventDefault();
      }
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="flex items-center justify-center h-[400px] bg-gray-50 rounded-lg">
        <div className="text-center">
          <p className="text-gray-500 mb-2">
            차트를 로드하는 중 문제가 발생했습니다.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            새로고침
          </button>
        </div>
      </div>
    );
  }

  if (!isClient) {
    return (
      fallback || (
        <div className="flex items-center justify-center h-[400px]">
          <div className="text-center">
            <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm text-gray-500">차트 준비 중...</p>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
}
