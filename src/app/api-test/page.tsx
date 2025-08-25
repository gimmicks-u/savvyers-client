'use client';

import { useState } from 'react';
import { api } from '@/remote/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function ApiTestPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<any>(null);

  const testApi = async (testName: string, apiCall: () => Promise<any>) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await apiCall();
      setResult({ testName, data: response });
    } catch (err) {
      setError({ testName, error: err });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">API 테스트 페이지</h1>
      
      <div className="grid gap-4 mb-8">
        <Button
          onClick={() => testApi('제품 목록 조회', () => api.products.list())}
          disabled={loading}
        >
          제품 목록 조회 테스트
        </Button>

        <Button
          onClick={() => testApi('제품 검색', () => 
            api.products.list({ query: '닭가슴살', page: 1, pageSize: 5 })
          )}
          disabled={loading}
        >
          제품 검색 테스트 (닭가슴살)
        </Button>

        <Button
          onClick={() => testApi('제품 필터링', () => 
            api.products.list({ 
              categories: ['chicken_breast', 'salad'],
              proteinMin: 20,
              sort: 'protein_desc'
            })
          )}
          disabled={loading}
        >
          제품 필터링 테스트 (고단백)
        </Button>

        <Button
          onClick={() => testApi('제품 상세 조회', () => 
            api.products.getById('prod_001')
          )}
          disabled={loading}
        >
          제품 상세 조회 테스트
        </Button>

        <Button
          onClick={() => testApi('제품 비교', () => 
            api.products.compare(['prod_001', 'prod_002', 'prod_003'])
          )}
          disabled={loading}
        >
          제품 비교 테스트
        </Button>
      </div>

      {loading && (
        <Card className="p-4">
          <p>로딩 중...</p>
        </Card>
      )}

      {result && (
        <Card className="p-4">
          <h2 className="text-xl font-semibold mb-2">
            테스트 결과: {result.testName}
          </h2>
          <pre className="bg-gray-100 p-4 rounded overflow-auto max-h-96">
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </Card>
      )}

      {error && (
        <Card className="p-4 border-red-500">
          <h2 className="text-xl font-semibold mb-2 text-red-500">
            에러 발생: {error.testName}
          </h2>
          <pre className="bg-red-50 p-4 rounded overflow-auto max-h-96">
            {JSON.stringify(error.error, null, 2)}
          </pre>
        </Card>
      )}
    </div>
  );
}
