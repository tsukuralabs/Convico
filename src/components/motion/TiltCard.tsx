import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { REDUCED_MOTION_QUERY } from '../../lib/gsap';

const COARSE_POINTER_QUERY = '(pointer: coarse)';
const TILT_SPRING = { stiffness: 240, damping: 26, mass: 0.5 };
const GLARE_SPRING = { stiffness: 200, damping: 28 };

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

function canUseTiltEffect(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return (
    !window.matchMedia(REDUCED_MOTION_QUERY).matches &&
    !window.matchMedia(COARSE_POINTER_QUERY).matches
  );
}

/**
 * Subtle 3D perspective card wrapper with optional radial spotlight glare.
 * GPU-composited only; disabled on coarse pointers and reduced motion.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState<boolean>(canUseTiltEffect);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springRotateX = useSpring(rotateX, TILT_SPRING);
  const springRotateY = useSpring(rotateY, TILT_SPRING);
  const springGlareX = useSpring(glareX, GLARE_SPRING);
  const springGlareY = useSpring(glareY, GLARE_SPRING);
  const springGlareOpacity = useSpring(glareOpacity, GLARE_SPRING);

  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${springGlareX}% ${springGlareY}%, rgba(232, 220, 255, 0.16), rgba(195, 162, 247, 0.06) 40%, transparent 72%)`;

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
      rotateX.set(0);
      rotateY.set(0);
      glareOpacity.set(0);
    }
  }, [enabled, rotateX, rotateY, glareOpacity]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);

    if (glare) {
      glareX.set(px * 100);
      glareY.set(py * 100);
      glareOpacity.set(1);
    }
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative will-change-transform ${className}`}
      style={
        enabled
          ? {
              transformPerspective: 900,
              rotateX: springRotateX,
              rotateY: springRotateY,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
    >
      {children}
      {enabled && glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background: glareBackground,
            opacity: springGlareOpacity,
          }}
        />
      )}
    </motion.div>
  );
}
