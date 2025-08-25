import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/features/product/api';
import { SearchFilterParamsSchema } from '@/types';
import { ApiException, ErrorCodes } from '@/lib/api-error';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // URL 파라미터를 객체로 변환
    const params: any = {
      query: searchParams.get('query') || undefined,
      sort: searchParams.get('sort') || undefined,
      page: searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined,
      pageSize: searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined,
    };

    // 배열 파라미터 처리
    const categories = searchParams.getAll('categories');
    if (categories.length > 0) params.categories = categories;

    const brands = searchParams.getAll('brands');
    if (brands.length > 0) params.brands = brands;

    const tags = searchParams.getAll('tags');
    if (tags.length > 0) params.tags = tags;

    // 범위 파라미터 처리
    const priceMin = searchParams.get('priceMin');
    const priceMax = searchParams.get('priceMax');
    if (priceMin || priceMax) {
      params.priceRange = {
        min: priceMin ? parseFloat(priceMin) : undefined,
        max: priceMax ? parseFloat(priceMax) : undefined,
      };
    }

    const caloriesMin = searchParams.get('caloriesMin');
    const caloriesMax = searchParams.get('caloriesMax');
    if (caloriesMin || caloriesMax) {
      params.caloriesRange = {
        min: caloriesMin ? parseFloat(caloriesMin) : undefined,
        max: caloriesMax ? parseFloat(caloriesMax) : undefined,
      };
    }

    const proteinMin = searchParams.get('proteinMin');
    const proteinMax = searchParams.get('proteinMax');
    if (proteinMin || proteinMax) {
      params.proteinRange = {
        min: proteinMin ? parseFloat(proteinMin) : undefined,
        max: proteinMax ? parseFloat(proteinMax) : undefined,
      };
    }

    // 파라미터 유효성 검사
    const validatedParams = SearchFilterParamsSchema.parse(params);

    // 제품 목록 조회
    const response = await getProducts(validatedParams);

    return NextResponse.json(response);
  } catch (error) {
    if (error instanceof ApiException) {
      return NextResponse.json(
        error.toJSON(),
        { status: 400 }
      );
    }

    // Zod 유효성 검사 에러
    if (error instanceof Error && error.name === 'ZodError') {
      const apiError = new ApiException(
        '잘못된 요청 파라미터입니다.',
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
      '제품 목록을 불러오는 중 오류가 발생했습니다.',
      ErrorCodes.UNKNOWN_ERROR,
      error
    );
    return NextResponse.json(
      apiError.toJSON(),
      { status: 500 }
    );
  }
}
