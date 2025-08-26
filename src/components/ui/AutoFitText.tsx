'use client';

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

type AutoFitTextProps = {
  children: (
    ref: React.Ref<HTMLParagraphElement>,
    style: React.CSSProperties
  ) => React.ReactNode;
  className?: string;
  minFontSize?: number; // px
  maxFontSize?: number; // px
  /**
   * Extra horizontal padding to reserve when fitting (px). Useful when text is centered
   * and we want to keep tiny margins within the container.
   */
  horizontalPadding?: number;
};

/**
 * AutoFitText ensures its text content fits on a single line by shrinking font size as needed.
 * It uses a binary search to find the largest font size that does not overflow the container.
 */
export default function AutoFitText({
  children,
  className = '',
  minFontSize = 16,
  maxFontSize = 72,
  horizontalPadding = 8,
}: AutoFitTextProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [fontSize, setFontSize] = useState<number>(maxFontSize);

  const fit = useCallback(() => {
    const wrapper = wrapperRef.current;
    const textEl = textRef.current;
    if (!wrapper || !textEl) return;

    // Ensure one-line measurement
    textEl.style.whiteSpace = 'nowrap';
    textEl.style.display = 'inline-block';

    const available = Math.max(0, wrapper.clientWidth - horizontalPadding * 2);
    if (available === 0) return;

    let low = minFontSize;
    let high = maxFontSize;
    let best = minFontSize;

    // Binary search the largest font size that fits the width
    for (let i = 0; i < 12; i++) {
      const mid = Math.floor((low + high) / 2);
      textEl.style.fontSize = `${mid}px`;
      // Force sync layout read
      const needed = Math.ceil(textEl.scrollWidth);

      if (needed <= available) {
        best = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
      if (low > high) break;
    }
    setFontSize(best);
  }, [horizontalPadding, maxFontSize, minFontSize]);

  useLayoutEffect(() => {
    fit();
  }, [fit]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const ro = new ResizeObserver(() => {
      fit();
    });
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [fit]);

  return (
    <div ref={wrapperRef} className={className} style={{ width: '100%' }}>
      {children(textRef, { fontSize, whiteSpace: 'nowrap' })}
    </div>
  );
}
