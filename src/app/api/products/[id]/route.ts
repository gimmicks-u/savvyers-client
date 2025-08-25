import { NextRequest, NextResponse } from 'next/server';
import { getProductById } from '@/features/product/api';
import { ApiException, ErrorCodes } from '@/lib/api-error';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    if (!id) {
      throw new ApiException(
        '제품 ID가 필요합니다.',
        ErrorCodes.INVALID_PRODUCT_ID
      );
    }

    const response = await getProductById(id);
    return NextResponse.json(response);
  } catch (error) {
    if (error instanceof ApiException) {
      const status = error.code === ErrorCodes.PRODUCT_NOT_FOUND ? 404 : 400;
      return NextResponse.json(error.toJSON(), { status });
    }

    const apiError = new ApiException(
      '제품 정보를 불러오는 중 오류가 발생했습니다.',
      ErrorCodes.UNKNOWN_ERROR,
      error
    );
    return NextResponse.json(apiError.toJSON(), { status: 500 });
  }
}
