import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Fixed top scroll progress indicator driven by GPU-composited `scaleX`.
 */
export default function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[2px] pointer-events-none origin-left will-change-transform"
      style={{
        scaleX: prefersReduced ? scrollYProgress : smoothScaleX,
        background: 'linear-gradient(90deg, #8B5FD6 0%, #C3A2F7 55%, #E8DCFF 100%)',
        boxShadow: '0 0 10px rgba(195, 162, 247, 0.55), 0 0 2px rgba(232, 220, 255, 0.8)',
      }}
    />
  );
}
