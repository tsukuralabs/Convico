import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { REDUCED_MOTION_QUERY } from '../../lib/gsap';

const COARSE_POINTER_QUERY = '(pointer: coarse)';
const SPRING_CONFIG = { stiffness: 260, damping: 20, mass: 0.4 };

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

function canUseMagneticEffect(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return (
    !window.matchMedia(REDUCED_MOTION_QUERY).matches &&
    !window.matchMedia(COARSE_POINTER_QUERY).matches
  );
}

/**
 * Subtle magnetic cursor-tracking wrapper driven exclusively by GPU `x`/`y` transforms.
 * Disabled on coarse pointers (touch devices) and when reduced motion is preferred.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState<boolean>(canUseMagneticEffect);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const reducedQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const coarseQuery = window.matchMedia(COARSE_POINTER_QUERY);

    const update = () => {
      setEnabled(!reducedQuery.matches && !coarseQuery.matches);
    };

    update();
    reducedQuery.addEventListener('change', update);
    coarseQuery.addEventListener('change', update);

    return () => {
      reducedQuery.removeEventListener('change', update);
      coarseQuery.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      x.set(0);
      y.set(0);
    }
  }, [enabled, x, y]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block will-change-transform ${className}`}
      style={enabled ? { x: springX, y: springY } : undefined}
    >
      {children}
    </motion.div>
  );
}
