'use client';

import LogoLoop from '@/animations/LogoLoop/LogoLoop';
import SplitText from '@/animations/SplitText/SplitText';
import HeroOverlay from '@/components/HeroOverlay';

export default function Home() {
  const foodIcons1 = [
    { src: '/biscuits.png' },
    { src: '/butter.png' },
    { src: '/canned_soup.png' },
    { src: '/cereal.png' },
  ];

  const foodIcons2 = [
    { src: '/coffee.png' },
    { src: '/coke.png' },
    { src: '/cookie.png' },
    { src: '/jelly.png' },
  ];

  const foodIcons3 = [
    { src: '/noodle.png' },
    { src: '/pizza.png' },
    { src: '/popcorn.png' },
    { src: '/potato_chips.png' },
  ];

  const foodIcons4 = [
    { src: '/cheese.png' },
    { src: '/chocolate.png' },
    { src: '/ketchup.png' },
    { src: '/milk.png' },
    { src: '/soda.png' },
    { src: '/yogurt.png' },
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
        <div className='space-y-6'>
          <div className='space-y-2'>
            <SplitText
              text='똑똑한 영양정보 비교'
              className='text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight'
              delay={60}
              duration={2}
              ease='bounce.out'
              splitType='chars'
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin='-100px'
              textAlign='center'
            />

            <p className='text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto'>
              가공식품의 영양정보를 한눈에 비교하고 건강한 선택을 도와드립니다
            </p>
          </div>

          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <button className='px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors'>
              제품 비교하기
            </button>
            <button className='px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors'>
              더 알아보기
            </button>
          </div>
        </div>
      </HeroOverlay>
    </div>
  );
}
