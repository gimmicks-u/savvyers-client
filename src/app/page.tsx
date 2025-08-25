'use client';

import LogoLoop from '@/animations/LogoLoop/LogoLoop';

export default function Home() {
  const foodIcons1 = [
    { src: '/biscuits.png' },
    { src: '/butter.png' },
    { src: '/canned_soup.png' },
    { src: '/cereal.png' },
    { src: '/cheese.png' },
    { src: '/chocolate.png' },
  ];

  const foodIcons2 = [
    { src: '/coffee.png' },
    { src: '/coke.png' },
    { src: '/cookie.png' },
    { src: '/jelly.png' },
    { src: '/ketchup.png' },
    { src: '/milk.png' },
  ];

  const foodIcons3 = [
    { src: '/noodle.png' },
    { src: '/pizza.png' },
    { src: '/popcorn.png' },
    { src: '/potato_chips.png' },
    { src: '/soda.png' },
    { src: '/yogurt.png' },
  ];

  return (
    // <div className='pt-24'>
    <div>
      <LogoLoop
        logos={foodIcons1}
        speed={70}
        direction='left'
        logoHeight={'clamp(150px, 18vw, 200px)'}
        gap={40}
        pauseOnHover={false}
        fadeOut
        fadeOutColor='#ffffff'
        ariaLabel='가공식품 영양성분 비교 제품들'
      />
      <LogoLoop
        logos={foodIcons2}
        speed={70}
        direction='right'
        logoHeight={'clamp(150px, 18vw, 200px)'}
        gap={40}
        pauseOnHover={false}
        fadeOut
        fadeOutColor='#ffffff'
        ariaLabel='가공식품 영양성분 비교 제품들'
      />
      <LogoLoop
        logos={foodIcons3}
        speed={70}
        direction='left'
        logoHeight={'clamp(150px, 18vw, 200px)'}
        gap={40}
        pauseOnHover={false}
        fadeOut
        fadeOutColor='#ffffff'
        ariaLabel='가공식품 영양성분 비교 제품들'
      />
      <LogoLoop
        logos={foodIcons3}
        speed={70}
        direction='right'
        logoHeight={'clamp(150px, 18vw, 200px)'}
        gap={40}
        pauseOnHover={false}
        fadeOut
        fadeOutColor='#ffffff'
        ariaLabel='가공식품 영양성분 비교 제품들'
      />
      <LogoLoop
        logos={foodIcons3}
        speed={70}
        direction='left'
        logoHeight={'clamp(150px, 18vw, 200px)'}
        gap={40}
        pauseOnHover={false}
        fadeOut
        fadeOutColor='#ffffff'
        ariaLabel='가공식품 영양성분 비교 제품들'
      />
    </div>
  );
}
