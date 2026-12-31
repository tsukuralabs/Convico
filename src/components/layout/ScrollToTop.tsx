import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../../lib/gsap';
import { scrollToSectionId } from './Navbar';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (hash) {
      const targetId = hash.replace('#', '');
      if (pathnameChanged) {
        // Wait for route mount, then jump cleanly to exact section offset.
        const timer = window.setTimeout(() => {
          ScrollTrigger.refresh();
          scrollToSectionId(targetId);
        }, 100);
        return () => window.clearTimeout(timer);
      }

      scrollToSectionId(targetId);
      return;
    }

    if (pathnameChanged) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
      return () => window.clearTimeout(refreshTimer);
    }
  }, [pathname, hash]);

  return null;
}
