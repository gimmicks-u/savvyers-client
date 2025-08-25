'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Search, 
  ShoppingCart, 
  Sparkles, 
  Users, 
  TrendingUp,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Zap,
  Shield,
  Smartphone
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-primary/5 to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative mx-auto px-4 py-24 md:py-32">
          <div className="flex flex-col items-center text-center space-y-8">
            <Badge variant="secondary" className="px-4 py-1.5">
              <Sparkles className="w-4 h-4 mr-2" />
              건강한 선택의 시작
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl">
              가공식품 영양성분을
              <span className="text-primary block mt-2">한눈에 비교하세요</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl">
              복잡한 영양성분표를 읽을 필요 없이, 
              여러 제품의 영양정보를 쉽고 빠르게 비교해보세요.
              건강한 식품 선택이 더 쉬워집니다.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link href="/products">
                <Button size="lg" className="gap-2">
                  제품 비교 시작하기
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                사용 방법 보기
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 md:gap-16 mt-16">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground mt-1">등록된 제품</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">7가지</p>
                <p className="text-sm text-muted-foreground mt-1">영양성분 비교</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">4개</p>
                <p className="text-sm text-muted-foreground mt-1">동시 비교 가능</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              왜 우리 서비스를 선택해야 할까요?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              건강한 식품 선택을 위한 가장 쉽고 빠른 방법
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">쉬운 검색</h3>
                <p className="text-muted-foreground">
                  제품명, 브랜드, 카테고리로 원하는 제품을 빠르게 찾아보세요. 
                  영양성분 범위로도 필터링이 가능합니다.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">직관적인 비교</h3>
                <p className="text-muted-foreground">
                  막대 그래프와 레이더 차트로 영양성분을 한눈에 비교하세요. 
                  최대 4개 제품까지 동시 비교가 가능합니다.
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <ShoppingCart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">구매 연동</h3>
                <p className="text-muted-foreground">
                  마음에 드는 제품을 찾으셨나요? 
                  바로 온라인 쇼핑몰로 이동해 구매할 수 있습니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              간단한 3단계로 시작하세요
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">제품 검색</h3>
              <p className="text-muted-foreground">
                비교하고 싶은 가공식품을 검색하거나 카테고리에서 선택하세요
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">비교 목록 추가</h3>
              <p className="text-muted-foreground">
                최대 4개까지 제품을 선택해 비교 목록에 추가하세요
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">결과 확인</h3>
              <p className="text-muted-foreground">
                차트와 표로 영양성분을 비교하고 건강한 선택을 하세요
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                건강한 식생활의 시작,
                <span className="text-primary block mt-2">정확한 정보에서부터</span>
              </h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">7가지 핵심 영양성분 비교</h4>
                    <p className="text-muted-foreground">
                      칼로리, 탄수화물, 단백질, 지방, 당류, 나트륨, 콜레스테롤을 한번에 비교하세요
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">일일 권장량 대비 비율 표시</h4>
                    <p className="text-muted-foreground">
                      각 영양성분이 일일 권장 섭취량의 몇 %인지 쉽게 확인할 수 있습니다
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-1">SNS 공유 기능</h4>
                    <p className="text-muted-foreground">
                      비교 결과를 이미지로 저장하고 친구들과 공유해보세요
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Zap className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">빠른 비교</h4>
                    <p className="text-sm text-muted-foreground">3분 이내에 비교 완료</p>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Shield className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">정확한 정보</h4>
                    <p className="text-sm text-muted-foreground">공식 영양성분표 기반</p>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Smartphone className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">모바일 최적화</h4>
                    <p className="text-sm text-muted-foreground">언제 어디서나 사용</p>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Users className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold mb-2">무료 이용</h4>
                    <p className="text-sm text-muted-foreground">회원가입 없이 사용</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            건강한 식품 선택, 더 이상 어렵지 않습니다.
            영양성분 비교로 현명한 소비를 시작하세요.
          </p>
          <Link href="/products">
            <Button size="lg" variant="secondary" className="gap-2">
              무료로 시작하기
              <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
