'use client';

import { Food } from '@/types/food';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useEffect, useState } from 'react';

interface NutrientBarChartProps {
  foods: Food[];
  nutrient:
    | 'calories'
    | 'carbohydrates'
    | 'protein'
    | 'fat'
    | 'sugar'
    | 'sodium'
    | 'cholesterol';
  title: string;
  unit: string;
}

// 차트 색상 팔레트 (레이더 차트와 동일)
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

export default function NutrientBarChart({
  foods,
  nutrient,
  title,
  unit,
}: NutrientBarChartProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // 바 차트용 데이터 변환
  const barData = foods.map((food, index) => ({
    name: food.name,
    value: food.nutrition[nutrient],
    color: COLORS[index],
    brand: food.brand,
  }));

  // 커스텀 툴팁 컴포넌트
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;

      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{data.name}</p>
          <p className="text-sm text-gray-600">{data.brand}</p>
          <div className="flex items-center gap-2 mt-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: data.color }}
            />
            <span className="text-sm font-medium text-gray-900">
              {data.value.toFixed(1)}
              {unit}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  // 커스텀 Y축 라벨
  const CustomYAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const maxLength = 15;
    const text =
      payload.value.length > maxLength
        ? `${payload.value.substring(0, maxLength)}...`
        : payload.value;

    return (
      <text x={x} y={y} dy={3} textAnchor="end" fill="#6B7280" fontSize={12}>
        {text}
      </text>
    );
  };

  // X축 포매터 (숫자 포맷)
  const formatXAxisTick = (value: number) => {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}k`;
    }
    return value.toFixed(0);
  };

  // 클라이언트 사이드에서만 렌더링
  if (!isClient) {
    return (
      <div className="w-full">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-32">
          <div className="text-center">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-xs text-gray-500">로딩 중...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200 + foods.length * 30}>
        <BarChart
          data={barData}
          layout="horizontal"
          margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis
            type="number"
            tick={{ fontSize: 11, fill: '#9CA3AF' }}
            tickFormatter={formatXAxisTick}
            domain={[0, 'dataMax']}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={<CustomYAxisTick />}
            width={90}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F4F6' }} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {barData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* 단위 표시 */}
      <div className="text-right mt-2">
        <span className="text-xs text-gray-500">단위: {unit}</span>
      </div>
    </div>
  );
}

// 영양소별 차트 그룹 컴포넌트
export function NutrientBarChartGroup({ foods }: { foods: Food[] }) {
  const nutrients = [
    { key: 'calories' as const, title: '칼로리', unit: 'kcal' },
    { key: 'protein' as const, title: '단백질', unit: 'g' },
    { key: 'carbohydrates' as const, title: '탄수화물', unit: 'g' },
    { key: 'fat' as const, title: '지방', unit: 'g' },
    { key: 'sugar' as const, title: '당류', unit: 'g' },
    { key: 'sodium' as const, title: '나트륨', unit: 'mg' },
    { key: 'cholesterol' as const, title: '콜레스테롤', unit: 'mg' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {nutrients.map((nutrient) => (
        <div
          key={nutrient.key}
          className="bg-white p-4 rounded-lg border border-gray-200"
        >
          <NutrientBarChart
            foods={foods}
            nutrient={nutrient.key}
            title={nutrient.title}
            unit={nutrient.unit}
          />
        </div>
      ))}
    </div>
  );
}
