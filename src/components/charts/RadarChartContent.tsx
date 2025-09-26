'use client';

import { Food } from '@/types/food';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { getSeriesColor } from '@/constants/chart';

interface RadarChartContentProps {
  foods: Food[];
}

// 공통 팔레트 사용

export default function RadarChartContent({ foods }: RadarChartContentProps) {
  // 영양소별 최대값 정의 (정규화를 위한 기준값)
  const maxValues = {
    열량: 600, // kcal
    탄수화물: 100, // g
    단백질: 30, // g
    지방: 40, // g
    당류: 40, // g
    나트륨: 2000, // mg
    콜레스테롤: 300, // mg
  };

  // 레이더 차트용 데이터 변환
  const radarData = [
    {
      nutrient: '열량',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]: Number.isFinite(food.nutrition.calories)
            ? (food.nutrition.calories / maxValues.열량) * 100
            : 0,
        }),
        {},
      ),
    },
    {
      nutrient: '탄수화물',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]:
            (food.nutrition.carbohydrates / maxValues.탄수화물) * 100,
        }),
        {},
      ),
    },
    {
      nutrient: '단백질',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]: (food.nutrition.protein / maxValues.단백질) * 100,
        }),
        {},
      ),
    },
    {
      nutrient: '지방',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]: (food.nutrition.fat / maxValues.지방) * 100,
        }),
        {},
      ),
    },
    {
      nutrient: '당류',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]: (food.nutrition.sugar / maxValues.당류) * 100,
        }),
        {},
      ),
    },
    {
      nutrient: '나트륨',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]: (food.nutrition.sodium / maxValues.나트륨) * 100,
        }),
        {},
      ),
    },
    {
      nutrient: '콜레스테롤',
      ...foods.reduce(
        (acc, food, index) => ({
          ...acc,
          [food.name]:
            (food.nutrition.cholesterol / maxValues.콜레스테롤) * 100,
        }),
        {},
      ),
    },
  ];

  // 커스텀 툴팁 컴포넌트
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const nutrientKey = label as keyof typeof maxValues;
      const maxValue = maxValues[nutrientKey];

      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => {
            const food = foods.find((f) => f.name === entry.dataKey);
            if (!food) return null;

            // 실제 값 계산
            const actualValue = (entry.value / 100) * maxValue;
            let displayValue = actualValue.toFixed(1);
            let unit = 'g';

            if (nutrientKey === '열량') {
              unit = 'kcal';
              displayValue = actualValue.toFixed(0);
            } else if (
              nutrientKey === '나트륨' ||
              nutrientKey === '콜레스테롤'
            ) {
              unit = 'mg';
              displayValue = actualValue.toFixed(0);
            }

            return (
              <div key={entry.dataKey} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-gray-600">{entry.dataKey}:</span>
                <span className="text-sm font-medium text-gray-900">
                  {displayValue}
                  {unit}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  // 커스텀 범례 컴포넌트
  const CustomLegend = (props: any) => {
    const { payload } = props;

    return (
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={`item-${index}`} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-700">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={radarData}>
          <PolarGrid
            gridType="polygon"
            radialLines={true}
            strokeDasharray="3 3"
            stroke="#E5E7EB"
          />
          <PolarAngleAxis
            dataKey="nutrient"
            tick={{ fontSize: 12, fill: '#6B7280' }}
            className="font-medium"
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: '#9CA3AF' }}
            tickCount={5}
            axisLine={false}
          />

          {foods.map((food, index) => {
            const { stroke, fill } = getSeriesColor(index);
            return (
              <Radar
                key={food.id}
                name={food.name}
                dataKey={food.name}
                stroke={stroke}
                fill={fill}
                fillOpacity={1}
                strokeWidth={2}
              />
            );
          })}

          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
