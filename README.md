## Savvyers

흩어져 있는 가공식품 영양정보를 **한눈에 비교**하고 더 스마트하게 선택할 수 있도록 돕는 서비스입니다.

- **LIVE**: [savvyers.net](https://savvyers.net)

## 주요 기능

- **검색**: 키워드 기반 제품 검색 + 페이지네이션
- **제품 상세**: 영양성분(열량/나트륨/탄수화물/당류/지방/트랜스지방/포화지방/콜레스테롤/단백질) 및 제조사 정보 표시
- **비교 리스트(Sticky Drawer)**:
  - 최대 **4개**까지 비교 목록에 담기
  - 페이지 이동해도 유지(**Zustand persist + localStorage**)
  - 개별 제거 / 전체 삭제 / 드로어 접기·펼치기
- **비교 화면**:
  - 최소 **2개 이상** 선택 시 진입
  - **레이더 차트(Recharts)**로 영양 밸런스 시각화
  - **상세 비교 테이블** 제공

## 기술 스택

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **UI**: Tailwind CSS, shadcn/ui (Radix UI), lucide-react
- **Server State**: @tanstack/react-query
- **Client State**: zustand (+ persist)
- **HTTP Client**: axios
- **Charts**: recharts
- **Animation**: framer-motion, gsap
- **Tooling**: ESLint, Prettier, Husky + lint-staged
- **Infra/CI**: Docker, GitHub Actions, Nginx (Prod)

## 프로젝트 구조

```
src/
├── app/                        # Next.js App Router
│   ├── page.tsx                # 홈
│   ├── search/page.tsx         # 검색
│   ├── product/[id]/page.tsx   # 제품 상세
│   ├── compare/page.tsx        # 비교
│   ├── layout.tsx              # 루트 레이아웃
│   └── providers.tsx           # React Query + Theme Provider
├── components/
│   ├── charts/                 # Recharts 기반 차트 컴포넌트
│   ├── ui/                     # shadcn/ui 컴포넌트
│   ├── FoodCard.tsx            # 검색 결과 카드
│   ├── ComparisonBar.tsx       # Sticky 비교 드로어
│   └── ComparisonTable.tsx     # 비교 테이블
├── features/
│   └── products/               # feature 단위 API 구성
│       ├── api.ts              # API 호출
│       ├── hooks.ts            # React Query hooks
│       ├── types.ts            # DTO 타입
│       └── mappers.ts          # DTO → 도메인 타입 변환
├── remote/
│   └── http.ts                 # axios 인스턴스(베이스 URL)
├── store/
│   └── comparisonStore.ts      # 비교 상태(zustand persist)
├── hooks/
│   └── use-comparison.ts       # persist hydration 보조 훅
├── constants/
│   └── chart.ts                # 레이더/테이블 색상 팔레트
└── types/
    └── food.ts                 # 도메인 타입(Food/Nutrition)
```

## 코드 품질(리포지토리 정책)

- **Prettier**: `npm run format`
- **ESLint**: `npm run lint`
- **Git Hook**: Husky + lint-staged
  - 커밋 전에 변경 파일 기준으로 lint/format 자동 수행
- **주의**: `next.config.ts`에서 `eslint.ignoreDuringBuilds: true`로 설정되어 있어, 빌드 단계에서 ESLint가 배포를 막지 않습니다.

## 배포

### Dev 배포(단일 컨테이너)

- 트리거: `dev` 브랜치 push 또는 수동 실행
- 워크플로: `.github/workflows/deploy-dev.yml`
- 방식:
  - CI에서 Docker 이미지 빌드 → tar로 저장 → 서버로 전송
  - 서버에서 기존 컨테이너 제거 후 새 컨테이너 단일 실행 (무중단 보장 X)

### Prod 배포(Blue/Green 무중단)

- 트리거: `feature/ready-to-main` 브랜치 push 또는 수동 실행
- 워크플로: `.github/workflows/deploy-prod.yml`
- 구성:

```
Internet
  └─(HTTPS)
     Nginx
       └─ include: /etc/nginx/includes/savvyers-client-upstream.conf
            ├─ blue  -> 127.0.0.1:5001 (savvyers-client-prod-blue)
            └─ green -> 127.0.0.1:5002 (savvyers-client-prod-green)
```

- 동작 흐름(요약):
  1. GitHub Actions에서 **Docker 이미지 빌드** 후 태그(`GITHUB_SHA`)를 부여
  2. 이미지를 **tarball**로 만들어 서버로 전송(SCP)
  3. 서버에서 `deploy/prod/deploy-prod.sh <IMAGE_TAG>` 실행
  4. 실행 중인 컨테이너(blue/green)를 확인해 **반대편 슬롯**에 새 컨테이너 기동
  5. `curl http://localhost:<PORT>`로 **헬스체크 통과** 시
  6. Nginx upstream include 파일을 blue/green으로 교체 후 **nginx reload**
  7. 이전 슬롯 컨테이너 제거
