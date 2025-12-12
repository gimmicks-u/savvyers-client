'use client';

import axios from 'axios';

// Axios 인스턴스: 환경변수 기반 베이스 URL 사용
const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') ||
  'http://localhost:8080';

export const http = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false,
});

export function getApiBaseUrl() {
  return baseURL;
}
