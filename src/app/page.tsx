'use client';

import LogoLoop from '@/animations/LogoLoop/LogoLoop';
import SplitText from '@/animations/SplitText/SplitText';
import AutoFitText from '@/components/ui/AutoFitText';
import HeroOverlay from '@/components/HeroOverlay';
import SearchInput from '@/components/ui/SearchInput';

export default function Home() {
  const foodIcons1 = [
    { src: '/biscuits.webp' },
    { src: '/butter.webp' },
    { src: '/canned_soup.webp' },
    { src: '/cereal.webp' },
    { src: '/yogurt.webp' },
    { src: '/dumpling.webp' },
    { src: '/chicken_breast.webp' },
  ];

  const foodIcons2 = [
    { src: '/coffee.webp' },
    { src: '/coke.webp' },
    { src: '/cookie.webp' },
    { src: '/jelly.webp' },
    { src: '/bread.webp' },
    { src: '/fruit.webp' },
    { src: '/cheese_cake.webp' },
  ];

  const foodIcons3 = [
    { src: '/noodle.webp' },
    { src: '/pizza.webp' },
    { src: '/popcorn.webp' },
    { src: '/potato_chips.webp' },
    { src: '/chicken.webp' },
    { src: '/hotdog.webp' },
  ];

  const foodIcons4 = [
    { src: '/cheese.webp' },
    { src: '/chocolate.webp' },
    { src: '/ketchup.webp' },
    { src: '/milk.webp' },
    { src: '/soda.webp' },
    { src: '/icecream.webp' },
    { src: '/orange_juice.webp' },
  ];

  return (
    <div className='relative min-h-screen'>
      {/* LogoLoop 애니메이션 배경 */}
      <div>
        <LogoLoop
          logos={foodIcons1}
          speed={50}
          direction='left'
          logoHeight={'clamp(150px, 18vw, 200px)'}
          gap={20}
          pauseOnHover={false}
          fadeOut
          fadeOutColor='#ffffff'
          ariaLabel='가공식품 영양성분 비교 제품들'
        />
        <LogoLoop
          logos={foodIcons2}
          speed={50}
          direction='right'
          logoHeight={'clamp(150px, 18vw, 200px)'}
          gap={20}
          pauseOnHover={false}
          fadeOut
          fadeOutColor='#ffffff'
          ariaLabel='가공식품 영양성분 비교 제품들'
        />
        <LogoLoop
          logos={foodIcons3}
          speed={50}
          direction='left'
          logoHeight={'clamp(150px, 18vw, 200px)'}
          gap={20}
          pauseOnHover={false}
          fadeOut
          fadeOutColor='#ffffff'
          ariaLabel='가공식품 영양성분 비교 제품들'
        />
        <LogoLoop
          logos={foodIcons4}
          speed={50}
          direction='right'
          logoHeight={'clamp(150px, 18vw, 200px)'}
          gap={20}
          pauseOnHover={false}
          fadeOut
          fadeOutColor='#ffffff'
          ariaLabel='가공식품 영양성분 비교 제품들'
        />
      </div>

      {/* 히어로 오버레이 - 서비스 소개 영역 */}
      <HeroOverlay>
        <div className='space-y-2'>
          <div>
            <AutoFitText
              className='max-w-[92vw] mx-auto'
              minFontSize={15}
              maxFontSize={50}
              multiline
            >
              {(ref, style) => (
                <SplitText
                  text={`흩어져 있는 영양정보\n한눈에 비교하고 스마트하게 쇼핑.`}
                  className='font-bold text-gray-900 tracking-tight m-0 leading-tight'
                  style={style}
                  delay={60}
                  duration={2}
                  ease='bounce.out'
                  splitType='chars'
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin='-100px'
                  textAlign='center'
                  ref={ref}
                />
              )}
            </AutoFitText>
          </div>

          <SearchInput
            onSearch={(query) => {
              console.log('검색어:', query);
              // TODO: 검색 페이지로 이동 또는 검색 결과 처리
            }}
          />
        </div>
      </HeroOverlay>
    </div>
  );
}
