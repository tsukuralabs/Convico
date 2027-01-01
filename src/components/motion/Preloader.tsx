import { useEffect, useState } from 'react';
import ConvicoLogo from '../common/ConvicoLogo';
import {
  CRITICAL_HOME_IMAGES,
  preloadImages,
  warmImageCache,
} from '../../lib/imagePreloader';

const SESSION_KEY = 'convico_preloaded_v1';

/**
 * Lightweight, non-blocking initial preload UI.
 * Displays Convico's monogram and a smooth lavender progress bar while
 * critical WebP hero images finish loading, then fades out cleanly.
 * Capped at 1600ms so slow networks never stall access.
 */
export default function Preloader() {
  const [shouldRender, setShouldRender] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0.08);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Always warm secondary images in idle time, even on repeat visits.
    const cancelWarm = warmImageCache();

    if (!shouldRender) {
      return cancelWarm;
    }

    let finished = false;
    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;
    const startedAt = performance.now();

    const complete = () => {
      if (finished) return;
      finished = true;
      setProgress(1);

      const elapsed = performance.now() - startedAt;
      const minWait = Math.max(0, 320 - elapsed);

      fadeTimer = window.setTimeout(() => {
        setFadingOut(true);
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // ignore storage restrictions
        }
        hideTimer = window.setTimeout(() => {
          setShouldRender(false);
        }, 420);
      }, minWait);
    };

    const safetyTimer = window.setTimeout(complete, 1600);

    void preloadImages(CRITICAL_HOME_IMAGES, (p) => {
      if (!finished) {
        setProgress(Math.max(0.12, p));
      }
    }).then(() => {
      window.clearTimeout(safetyTimer);
      complete();
    });

    return () => {
      window.clearTimeout(safetyTimer);
      if (fadeTimer !== undefined) window.clearTimeout(fadeTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
      cancelWarm();
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  const percent = Math.round(progress * 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Convico"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09080C] transition-all duration-400 ease-out ${
        fadingOut ? 'pointer-events-none scale-[1.02] opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle ambient lavender halo (zero-cost radial gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80"
        style={{
          background:
            'radial-gradient(circle, rgba(184,146,242,0.18) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6">
        <div className="text-white">
          <ConvicoLogo variant="mark" className="h-9 w-9 text-white" uppercase />
        </div>

        {/* Hairline lavender progress track */}
        <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-white/[0.1] sm:w-56">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#8B5FD6] via-[#B892F2] to-[#D4B8FF] transition-[width] duration-250 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-white/45 tabular-nums">
          Loading worlds · {percent}%
        </p>
      </div>
    </div>
  );
}
