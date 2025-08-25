'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { NUTRITION_LABELS, NutritionKey } from '@/constants';
import dynamic from 'next/dynamic';

// Recharts 컴포넌트들을 동적으로 import
const ResponsiveContainer = dynamic(
  () => import('recharts').then((mod) => mod.ResponsiveContainer),
  { ssr: false }
);
const BarChart = dynamic(
  () => import('recharts').then((mod) => mod.BarChart),
  { ssr: false }
);
const Bar = dynamic(
  () => import('recharts').then((mod) => mod.Bar),
  { ssr: false }
);
const XAxis = dynamic(
  () => import('recharts').then((mod) => mod.XAxis),
  { ssr: false }
);
const YAxis = dynamic(
  () => import('recharts').then((mod) => mod.YAxis),
  { ssr: false }
);
const CartesianGrid = dynamic(
  () => import('recharts').then((mod) => mod.CartesianGrid),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import('recharts').then((mod) => mod.Tooltip),
  { ssr: false }
);
const Legend = dynamic(
  () => import('recharts').then((mod) => mod.Legend),
  { ssr: false }
);
import { Button } from '@/components/ui/button';
import { RotateCw } from 'lucide-react';

interface NutritionBarChartProps {
  products: Product[];
  className?: string;
}

// 차트 색상 팔레트
const CHART_COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];

export function NutritionBarChart({ products, className = '' }: NutritionBarChartProps) {
  const [isHorizontal, setIsHorizontal] = useState(false);

  // 바 차트용 데이터 변환
  const chartData = Object.keys(NUTRITION_LABELS).map((key) => {
    const nutritionKey = key as NutritionKey;
    const label = NUTRITION_LABELS[nutritionKey];

    const dataPoint: any = {
      name: label.label,
    };

    products.forEach((product, index) => {
      dataPoint[`product${index}`] = product.nutritionInfo[nutritionKey];
    });

    return dataPoint;
  });

  // 커스텀 툴팁
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length > 0) {
      const nutritionKey = Object.keys(NUTRITION_LABELS).find(
        key => NUTRITION_LABELS[key as NutritionKey].label === label
      ) as NutritionKey;
      const unit = nutritionKey ? NUTRITION_LABELS[nutritionKey].unit : '';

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
                <span className="font-medium">
                  {entry.value}{unit}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  // 커스텀 Y축 틱
  const renderYAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const nutritionKey = Object.keys(NUTRITION_LABELS).find(
      key => NUTRITION_LABELS[key as NutritionKey].label === payload.value
    ) as NutritionKey;
    const unit = nutritionKey ? NUTRITION_LABELS[nutritionKey].unit : '';

    return (
      <text x={x} y={y} textAnchor="end" fill="#666" fontSize={12}>
        {payload.value} ({unit})
      </text>
    );
  };

  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">영양성분별 비교</h3>
          <p className="text-sm text-muted-foreground">
            제품별 영양성분 함량 비교
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsHorizontal(!isHorizontal)}
        >
          <RotateCw className="h-4 w-4 mr-1" />
          {isHorizontal ? '세로 차트' : '가로 차트'}
        </Button>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          layout={isHorizontal ? 'horizontal' : 'vertical'}
          margin={{ top: 20, right: 30, left: isHorizontal ? 100 : 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          
          {isHorizontal ? (
            <>
              <XAxis type="number" />
              <YAxis 
                dataKey="name" 
                type="category"
                tick={renderYAxisTick}
                width={80}
              />
            </>
          ) : (
            <>
              <XAxis dataKey="name" />
              <YAxis />
            </>
          )}
          
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          
          {products.map((product, index) => (
            <Bar
              key={product.id}
              dataKey={`product${index}`}
              name={product.name}
              fill={CHART_COLORS[index]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
