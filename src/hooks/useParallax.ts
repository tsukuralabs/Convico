import { useEffect, type RefObject } from 'react';
import { gsap, REDUCED_MOTION_QUERY } from '../lib/gsap';

export interface UseParallaxOptions {
  /** Total pixel travel from bottom of viewport to top (default: 40). Positive moves down, negative moves up. */
  offsetPx?: number;
  /** Optional percentage travel (uses yPercent instead of px when provided). */
  yPercent?: number;
  /** Optional custom trigger element (defaults to targetRef itself). */
  triggerRef?: RefObject<Element | null>;
  /** Scrub smoothing in seconds (default: 0.65). */
  scrub?: number;
  /** Optional subtle scale applied at the same time (helpful for background images). */
  scale?: number;
  /** ScrollTrigger start position. */
  start?: string;
  /** ScrollTrigger end position. */
  end?: string;
}

/**
 * Applies smooth, scrubbed GSAP ScrollTrigger parallax motion to a DOM element.
 * Automatically scales down movement on mobile and respects prefers-reduced-motion.
 */
export function useParallax(
  targetRef: RefObject<Element | null>,
  options: UseParallaxOptions = {}
) {
  const {
    offsetPx = 40,
    yPercent,
    triggerRef,
    scrub = 0.25,
    scale,
    start = 'top bottom',
    end = 'bottom top',
  } = options;

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const trigger = triggerRef?.current ?? target;
    const mm = gsap.matchMedia();

    const buildTween = (factor: number) => {
      if (yPercent !== undefined) {
        const delta = yPercent * factor;
        gsap.fromTo(
          target,
          { yPercent: -delta, ...(scale ? { scale } : {}) },
          {
            yPercent: delta,
            ...(scale ? { scale } : {}),
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger,
              start,
              end,
              scrub,
            },
          }
        );
      } else {
        const delta = offsetPx * factor;
        gsap.fromTo(
          target,
          { y: -delta, ...(scale ? { scale } : {}) },
          {
            y: delta,
            ...(scale ? { scale } : {}),
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger,
              start,
              end,
              scrub,
            },
          }
        );
      }
    };

    mm.add(
      {
        desktop: `(min-width: 768px) and (prefers-reduced-motion: no-preference)`,
        mobile: `(max-width: 767px) and (prefers-reduced-motion: no-preference)`,
        reduceMotion: REDUCED_MOTION_QUERY,
      },
      (context) => {
        if (context.conditions?.reduceMotion) {
          gsap.set(target, { y: 0, yPercent: 0, clearProps: 'transform' });
          return;
        }
        buildTween(context.conditions?.mobile ? 0.55 : 1);
      }
    );

    return () => mm.revert();
  }, [targetRef, triggerRef, offsetPx, yPercent, scrub, scale, start, end]);
}
