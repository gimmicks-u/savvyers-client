export interface HaccpDataDTO {
  id: number | null;
  imgurl1: string | null;
  imgurl2: string | null;
  manufacture: string | null;
  prdlstNm: string | null;
}

export interface ProductDTO {
  id: number;
  foodNm: string;
  enerc: number; // kcal
  prot: number; // g
  fatce: number; // g
  fasat?: number; // saturated fat (g)
  fatrn?: number; // trans fat (g)
  chocdf: number; // g
  nat: number;
  chole: number; // mg
  sugar: number; // g
  mfrNm: string;
  /** 영양성분함량기준량(예: "100g", "1회 제공량 50g") */
  nutConSrtrQua?: string;
  haccpData: HaccpDataDTO | null;
}

export interface PageResponseDTO<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
    sort: unknown;
  };
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number; // current page
  sort: unknown;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}
