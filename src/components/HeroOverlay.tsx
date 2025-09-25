'use client';

import React from 'react';

interface HeroOverlayProps {
  children?: React.ReactNode;
  className?: string;
}

export default function HeroOverlay({
  children,
  className = '',
}: HeroOverlayProps) {
  return (
    <div
      className={`
        absolute inset-0 z-10 w-full h-full
        pointer-events-none
        ${className}
      `}
    >
      {/* 중앙에서 위아래로 투명해지는 그라데이션 */}
      <div
        className="
          absolute inset-0 w-full h-full
          bg-gradient-to-b 
          from-transparent 
          via-white/80 
          to-transparent
        "
        style={{
          backgroundImage: `
            linear-gradient(
              to bottom,
              transparent 0%,
              transparent 10%,
              rgba(255, 255, 255, 0.8) 30%,
              rgba(255, 255, 255, 0.95) 45%,
              rgba(255, 255, 255, 0.8) 60%,
              transparent 80%,
              transparent 100%
            )
          `,
        }}
      />

      {/* 서비스 소개 텍스트 영역 */}
      <div
        className="
          relative z-20 w-full h-full
          flex flex-col items-center justify-center
          pointer-events-auto
          px-2 sm:px-4 lg:px-6
          transform -translate-y-8 sm:-translate-y-12
        "
      >
        <div className="w-full mx-auto text-center">{children}</div>
      </div>
    </div>
  );
}
