import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({
  limitCallbacks: true,
  ignoreMobileResize: true,
});

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export { gsap, ScrollTrigger };
