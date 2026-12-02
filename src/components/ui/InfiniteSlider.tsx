'use client';
import { cn } from '@/lib/utils';
import React from 'react';

type InfiniteSliderProps = {
  children: React.ReactNode;
  gap?: number;
  duration?: number;
  durationOnHover?: number;
  direction?: 'horizontal' | 'vertical';
  reverse?: boolean;
  className?: string;
};

export function InfiniteSlider({
  children,
  gap = 16,
  duration = 25,
  direction = 'horizontal',
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const animClass =
    direction === 'horizontal'
      ? reverse
        ? 'animate-infinite-slider-right'
        : 'animate-infinite-slider-left'
      : reverse
        ? 'animate-infinite-slider-down'
        : 'animate-infinite-slider-up';

  const isHorizontal = direction === 'horizontal';

  return (
    <div className={cn('overflow-hidden', className)}>
      <div
        className={cn('flex w-max', animClass)}
        style={{
          '--slider-duration': `${duration}s`,
          flexDirection: isHorizontal ? 'row' : 'column',
        } as React.CSSProperties}
      >
        <div
          className="flex shrink-0"
          style={{
            gap: `${gap}px`,
            flexDirection: isHorizontal ? 'row' : 'column',
            paddingRight: isHorizontal ? `${gap}px` : undefined,
            paddingBottom: !isHorizontal ? `${gap}px` : undefined,
          }}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0"
          style={{
            gap: `${gap}px`,
            flexDirection: isHorizontal ? 'row' : 'column',
            paddingRight: isHorizontal ? `${gap}px` : undefined,
            paddingBottom: !isHorizontal ? `${gap}px` : undefined,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default InfiniteSlider;
