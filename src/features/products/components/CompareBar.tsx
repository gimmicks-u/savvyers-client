"use client";

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCompareStore } from '../../products/hooks/useCompareStore';

export default function CompareBar() {
  const router = useRouter();
  const { items, remove, clear } = useCompareStore();
  const canCompare = items.length >= 1; // allow 1+, but recommend 2+

  if (items.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-50">
      <div className="mx-auto w-full max-w-4xl px-4">
        <div className="rounded-2xl border border-gray-200 bg-white/70 backdrop-blur-md shadow-lg p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 overflow-x-auto">
                {items.map((p) => (
                  <div key={p.id} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-2 py-1">
                    <div className="relative w-10 h-10 overflow-hidden rounded-lg bg-gray-100">
                      {p.images?.[0] ? (
                        <Image src={p.images[0]} alt={p.name} fill sizes="40px" className="object-cover" />
                      ) : null}
                    </div>
                    <div className="text-sm text-gray-800 max-w-[140px] truncate">{p.name}</div>
                    <button
                      className="ml-1 rounded-full border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:bg-gray-50"
                      onClick={() => remove(p.id)}
                      aria-label="비교 목록에서 제거"
                    >
                      제거
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 hover:bg-gray-50"
                onClick={() => clear()}
              >
                전체 삭제
              </button>
              <button
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  canCompare
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                onClick={() => canCompare && router.push('/compare')}
                disabled={!canCompare}
              >
                비교하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

