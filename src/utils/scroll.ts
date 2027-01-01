import { LAYOUT } from '../config/themeConfig';
import { prefersReducedMotion } from './motion';

export function scrollToSectionId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - LAYOUT.headerHeight
  );
  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
  return true;
}

export function smoothScrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}
