import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import { CompareBar } from '@/features/compare/components/CompareBar';
import { Header } from '@/components/layout/Header';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: '영양비교 - 가공식품 영양성분 비교 플랫폼',
  description: '복잡한 영양성분표를 읽을 필요 없이, 여러 제품의 영양정보를 쉽고 빠르게 비교해보세요. 건강한 식품 선택이 더 쉬워집니다.',
  keywords: '영양성분, 비교, 가공식품, 칼로리, 단백질, 탄수화물, 지방, 당류, 나트륨, 콜레스테롤',
  openGraph: {
    title: '영양비교 - 가공식품 영양성분 비교 플랫폼',
    description: '복잡한 영양성분표를 읽을 필요 없이, 여러 제품의 영양정보를 쉽고 빠르게 비교해보세요.',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <CompareBar />
        </Providers>
      </body>
    </html>
  );
}
