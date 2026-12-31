import { useRef, type ReactNode, type RefObject } from 'react';
import { useParallax } from '../../hooks/useParallax';

interface ParallaxLayerProps {
  children: ReactNode;
  /** Convenience speed factor (converted to subtle pixel travel). */
  speed?: number;
  /** Explicit pixel range (-offsetPx to +offsetPx across viewport). */
  offsetPx?: number;
  /** Explicit percentage range (-yPercent to +yPercent). */
  yPercent?: number;
  /** Optional subtle scale (prevents edge gaps on parallax images). */
  scale?: number;
  /** Optional ScrollTrigger trigger element. */
  triggerRef?: RefObject<Element | null>;
  /** ScrollTrigger start override. */
  start?: string;
  /** ScrollTrigger end override. */
  end?: string;
  /** Scrub smoothness in seconds. */
  scrub?: number;
  className?: string;
}

/**
 * Wraps any background image or visual element in a smooth
 * GSAP ScrollTrigger parallax layer.
 */
export default function ParallaxLayer({
  children,
  speed = 0.08,
  offsetPx,
  yPercent,
  scale,
  triggerRef,
  start,
  end,
  scrub = 0.65,
  className = '',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const computedOffset = offsetPx !== undefined ? offsetPx : speed * 420;

  useParallax(ref, {
    offsetPx: computedOffset,
    yPercent,
    scale,
    triggerRef,
    start,
    end,
    scrub,
  });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
