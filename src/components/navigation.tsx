'use client';

import { useRouter, usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const showBackButton = pathname?.startsWith('/compare');
  return (
    //  <nav className='sticky top-4 z-50 mx-auto max-w-4xl px-4'>
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
      <div className="relative flex h-12 sm:h-14 items-center justify-center rounded-full border border-gray-200 bg-white/40 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] px-6 sm:px-8">
        {showBackButton && (
          <button
            onClick={() => router.back()}
            aria-label="돌아가기"
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 rounded-full text-gray-700 hover:bg-white/60 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={() => router.push('/')}
          aria-label="홈으로 이동"
          className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight hover:text-gray-700 transition-colors cursor-pointer"
        >
          savvyers
        </button>
      </div>
    </nav>
  );
}
