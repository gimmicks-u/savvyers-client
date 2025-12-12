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
      {/* 네비게이션 아래 영역 기준의 하얀색 그라데이션 */}
      <div
        className="
          absolute left-0 right-0
          w-full
          bg-gradient-to-b
          from-transparent via-white/80 to-transparent
        "
        style={{
          top: 'var(--nav-offset)',
          height: 'calc(100vh - var(--nav-offset))',
        }}
      />

      {/* 서비스 소개 텍스트 영역 */}
      <div
        className="
          absolute left-0 right-0 z-20
          w-full
          flex flex-col items-center justify-center
          pointer-events-auto
          px-2 sm:px-4 lg:px-6
        "
        style={{
          top: 'var(--nav-offset)',
          minHeight: 'calc(100vh - var(--nav-offset))',
        }}
      >
        <div className="w-full mx-auto text-center">{children}</div>
      </div>
    </div>
  );
}
