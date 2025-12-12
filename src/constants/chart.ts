'use client';

export type SeriesColor = {
  fill: string;
  stroke: string;
};

// 레이더 차트 및 관련 UI(범례, 테이블 표기)에 사용하는 공통 색상 팔레트
export const RADAR_SERIES_COLORS: SeriesColor[] = [
  { fill: 'rgba(158, 206, 255, 0.7)', stroke: 'rgba(108, 156, 205, 1)' }, // 소프트 블루
  { fill: 'rgba(162, 213, 181, 0.7)', stroke: 'rgba(112, 163, 131, 1)' }, // 젠틀 그린
  { fill: 'rgba(255, 212, 158, 0.7)', stroke: 'rgba(205, 162, 108, 1)' }, // 웜 피치
  { fill: 'rgba(255, 174, 194, 0.7)', stroke: 'rgba(205, 124, 144, 1)' }, // 스위트 핑크
];

export function getSeriesColor(index: number): SeriesColor {
  const paletteSize = RADAR_SERIES_COLORS.length;
  return RADAR_SERIES_COLORS[index % paletteSize];
}
