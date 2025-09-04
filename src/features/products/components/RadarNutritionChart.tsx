"use client";

import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import type { Product } from '../../products/types';
import { METRICS, METRIC_LABELS, METRIC_LOWER_IS_BETTER, METRIC_UNITS, CHART_COLORS } from '../../products/constants/nutrition';

interface RadarNutritionChartProps {
  products: Product[];
}

type ChartDatum = {
  metric: string; // label
  key: string; // metric key
  [seriesKey: string]: any;
};

export default function RadarNutritionChart({ products }: RadarNutritionChartProps) {
  // Prepare normalization across selected products
  const metricStats = METRICS.map((m) => {
    const values = products.map((p) => p.nutrition[m]).filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
    const min = values.length ? Math.min(...values) : 0;
    const max = values.length ? Math.max(...values) : 1;
    const range = Math.max(1e-6, max - min || (max !== 0 ? Math.abs(max) : 1));
    return { key: m, min, max, range } as const;
  });

  const data: ChartDatum[] = METRICS.map((m) => {
    const stat = metricStats.find((s) => s.key === m)!;
    const lowerIsBetter = METRIC_LOWER_IS_BETTER[m];
    const row: ChartDatum = { metric: METRIC_LABELS[m], key: m } as any;
    products.forEach((p, i) => {
      const raw = p.nutrition[m];
      let normalized = 0;
      if (typeof raw === 'number' && !Number.isNaN(raw)) {
        normalized = (raw - stat.min) / stat.range;
        if (lowerIsBetter) normalized = 1 - normalized;
        normalized = Math.max(0, Math.min(1, normalized));
      } else {
        normalized = 0; // no data
      }
      row[`p${i}`] = normalized;
      row[`p${i}__raw`] = raw;
    });
    return row;
  });

  return (
    <div className="w-full h-[420px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid />
          <PolarAngleAxis dataKey="metric" />
          <PolarRadiusAxis angle={30} domain={[0, 1]} tick={false} />
          {products.map((p, i) => (
            <Radar
              key={p.id}
              name={p.name}
              dataKey={`p${i}`}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              fill={CHART_COLORS[i % CHART_COLORS.length]}
              fillOpacity={0.2}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>
      {/* Custom legend */}
      <div className="mt-3 flex flex-wrap gap-3 justify-center">
        {products.map((p, i) => (
          <div key={p.id} className="flex items-center gap-2 text-sm text-gray-800">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
              aria-hidden
            />
            <span className="truncate max-w-[160px]" title={p.name}>
              {p.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

