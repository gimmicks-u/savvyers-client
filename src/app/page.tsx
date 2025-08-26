'use client';

import LogoLoop from '@/animations/LogoLoop/LogoLoop';
import SplitText from '@/animations/SplitText/SplitText';
import AutoFitText from '@/components/ui/AutoFitText';
import HeroOverlay from '@/components/HeroOverlay';
import SearchInput from '@/components/ui/SearchInput';

export default function Home() {
  const foodIcons1 = [
    { src: '/biscuits.png' },
    { src: '/butter.png' },
    { src: '/canned_soup.png' },
    { src: '/cereal.png' },
    { src: '/yogurt.png' },
    { src: '/dumpling.png' },
    { src: '/chicken_breast.png' },
  ];

  const foodIcons2 = [
    { src: '/coffee.png' },
    { src: '/coke.png' },
    { src: '/cookie.png' },
    { src: '/jelly.png' },
    { src: '/bread.png' },
    { src: '/fruit.png' },
    { src: '/cheese_cake.png' },
  ];

  const foodIcons3 = [
    { src: '/noodle.png' },
    { src: '/pizza.png' },
    { src: '/popcorn.png' },
    { src: '/potato_chips.png' },
    { src: '/chicken.png' },
    { src: '/hotdog.png' },
  ];

  const foodIcons4 = [
    { src: '/cheese.png' },
    { src: '/chocolate.png' },
    { src: '/ketchup.png' },
    { src: '/milk.png' },
    { src: '/soda.png' },
    { src: '/icecream.png' },
    { src: '/orange_juice.png' },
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
        <div className='space-y-4'>
          <div>
            <AutoFitText
              className='max-w-[92vw] mx-auto'
              minFontSize={15}
              maxFontSize={50}
            >
              {(ref, style) => (
                <SplitText
                  text='흩어져 있는 영양정보'
                  className='font-bold text-gray-900 tracking-tight m-0'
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
            <AutoFitText
              className='max-w-[92vw] mx-auto -mt-[12px]'
              minFontSize={15}
              maxFontSize={50}
            >
              {(ref, style) => (
                <SplitText
                  text='한눈에 비교하고 스마트하게 쇼핑.'
                  className='font-bold text-gray-900 tracking-tight m-0'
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
