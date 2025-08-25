import { NextRequest, NextResponse } from 'next/server';
import { compareProducts } from '@/features/product/api';
import { ProductCompareRequestSchema } from '@/types';
import { ApiException, ErrorCodes } from '@/lib/api-error';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // 요청 데이터 유효성 검사
    const validatedRequest = ProductCompareRequestSchema.parse(body);

    // 제품 비교 실행
    const response = await compareProducts(validatedRequest);

    return NextResponse.json(response);
  } catch (error) {
    if (error instanceof ApiException) {
      const status = 
        error.code === ErrorCodes.COMPARE_MIN_PRODUCTS ||
        error.code === ErrorCodes.COMPARE_MAX_PRODUCTS
          ? 400
          : 500;
      return NextResponse.json(
        error.toJSON(),
        { status }
      );
    }

    // Zod 유효성 검사 에러
    if (error instanceof Error && error.name === 'ZodError') {
      const apiError = new ApiException(
        '잘못된 요청 데이터입니다.',
        ErrorCodes.VALIDATION_ERROR,
        error
      );
      return NextResponse.json(
        apiError.toJSON(),
        { status: 400 }
      );
    }

    // 기타 에러
    const apiError = new ApiException(
      '제품 비교 중 오류가 발생했습니다.',
      ErrorCodes.UNKNOWN_ERROR,
      error
    );
    return NextResponse.json(
      apiError.toJSON(),
      { status: 500 }
    );
  }
}
