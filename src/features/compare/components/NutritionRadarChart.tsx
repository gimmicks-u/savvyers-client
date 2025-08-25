'use client';

import { Product } from '@/types';
import { NUTRITION_LABELS } from '@/constants';
import dynamic from 'next/dynamic';

// Recharts 컴포넌트들을 동적으로 import
const ResponsiveContainer = dynamic(
  () => import('recharts').then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);
const RadarChart = dynamic(
  () => import('recharts').then((mod) => mod.RadarChart),
  { ssr: false }
);
const Radar = dynamic(
  () => import('recharts').then((mod) => mod.Radar),
  { ssr: false }
);
const PolarGrid = dynamic(
  () => import('recharts').then((mod) => mod.PolarGrid),
  { ssr: false }
);
const PolarAngleAxis = dynamic(
  () => import('recharts').then((mod) => mod.PolarAngleAxis),
  { ssr: false }
);
const PolarRadiusAxis = dynamic(
  () => import('recharts').then((mod) => mod.PolarRadiusAxis),
  { ssr: false }
);
const Legend = dynamic(
  () => import('recharts').then((mod) => mod.Legend),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import('recharts').then((mod) => mod.Tooltip),
  { ssr: false }
);

interface NutritionRadarChartProps {
  products: Product[];
  className?: string;
}

// 차트 색상 팔레트
const CHART_COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

// 영양성분별 권장 섭취량 (일일 기준)
const DAILY_VALUES = {
  calories: 2000,
  carbohydrates: 300,
  protein: 50,
  fat: 65,
  sugar: 50,
  sodium: 2300,
  cholesterol: 300,
};

export function NutritionRadarChart({ products, className = '' }: NutritionRadarChartProps) {
  // 레이더 차트용 데이터 변환
  const chartData = Object.keys(NUTRITION_LABELS).map((key) => {
    const nutritionKey = key as keyof typeof NUTRITION_LABELS;
    const label = NUTRITION_LABELS[nutritionKey];
    const dailyValue = DAILY_VALUES[nutritionKey];

    const dataPoint: any = {
      subject: label.label,
      fullMark: 100, // 최대값을 100%로 정규화
    };

    // 각 제품의 영양성분을 일일 권장량 대비 퍼센트로 변환
    products.forEach((product, index) => {
      const value = product.nutritionInfo[nutritionKey];
      const percentage = Math.min((value / dailyValue) * 100, 100);
      dataPoint[`product${index}`] = Math.round(percentage);
    });

    return dataPoint;
  });

  // 커스텀 툴팁
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length > 0) {
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="font-semibold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => {
            const product = products[parseInt(entry.dataKey.replace('product', ''))];
            return (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="flex-1">{product.name}:</span>
                <span className="font-medium">{entry.value}%</span>
              </div>
            );
          })}
          <p className="text-xs text-muted-foreground mt-2">
            * 일일 권장 섭취량 대비 비율
          </p>
        </div>
      );
    }
    return null;
  };

  // 커스텀 범례
  const renderLegend = (props: any) => {
    const { payload } = props;
    
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => {
          const productIndex = parseInt(entry.dataKey.replace('product', ''));
          const product = products[productIndex];
          
          return (
            <div key={entry.dataKey} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm">{product.name}</span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">영양성분 균형 비교</h3>
        <p className="text-sm text-muted-foreground">
          일일 권장 섭취량 대비 비율 (%)
        </p>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={chartData}>
          <PolarGrid strokeDasharray="3 3" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fontSize: 12 }}
            className="text-foreground"
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 10 }}
            tickCount={6}
          />
          
          {products.map((product, index) => (
            <Radar
              key={product.id}
              name={product.name}
              dataKey={`product${index}`}
              stroke={CHART_COLORS[index]}
              fill={CHART_COLORS[index]}
              fillOpacity={0.3}
              strokeWidth={2}
            />
          ))}
          
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </RadarChart>
      </ResponsiveContainer>

      <div className="mt-4 space-y-2 text-sm text-muted-foreground">
        <p>* 차트는 각 영양성분의 일일 권장 섭취량 대비 비율을 나타냅니다.</p>
        <p>* 100%를 초과하는 값은 100%로 표시됩니다.</p>
      </div>
    </div>
  );
}
