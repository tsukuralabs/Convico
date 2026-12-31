import { useEffect, useState, type RefObject } from 'react';

export interface ScrollCameraState {
  /** Normalized scroll progress through the target element (0 at top, 1 when scrolled past). */
  progress: number;
  /** Raw scrollY in pixels. */
  scrollY: number;
}

/**
 * Tracks scroll progress across a hero container using requestAnimationFrame
 * to drive multi-plane camera dolly, parallax, and depth-of-field rack focus.
 */
export function useScrollCamera(
  targetRef: RefObject<HTMLElement | null>
): ScrollCameraState {
  const [state, setState] = useState<ScrollCameraState>({
    progress: 0,
    scrollY: 0,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setState({ progress: 0, scrollY: 0 });
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = targetRef.current;
      const scrollY = window.scrollY || 0;
      if (!el) {
        setState({ progress: 0, scrollY });
        return;
      }
      const height = Math.max(el.offsetHeight, 1);
      const raw = scrollY / height;
      const progress = Math.min(1, Math.max(0, raw));
      setState({ progress, scrollY });
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef]);

  return state;
}
