export const CRITICAL_HOME_IMAGES = [
  '/images/hero-eclipse-castle.webp',
  '/images/hero-portal.webp',
  '/images/story-station-zero.webp',
  '/images/genre-thriller.webp',
  '/images/story-monsoon-letters.webp',
];

export const BACKGROUND_WARM_IMAGES = [
  '/images/innovation-portal.webp',
  '/images/innovation-portrait.webp',
  '/images/innovation-spire.webp',
  '/images/story-dragon.webp',
  '/images/story-tomorrow.webp',
  '/images/story-darwaza.webp',
  '/images/story-dhaba.webp',
  '/images/story-glass-alibi.webp',
  '/images/genre-adventure.webp',
  '/images/genre-drama.webp',
  '/images/experience-journal.webp',
  '/images/cta-eclipse-horizon.webp',
];

const preloadedSet = new Set<string>();

/**
 * Preloads a list of image URLs and reports normalized progress (0..1).
 * Never rejects so a single failed asset cannot stall the UI.
 */
export function preloadImages(
  urls: string[],
  onProgress?: (progress: number) => void
): Promise<void> {
  if (urls.length === 0) {
    onProgress?.(1);
    return Promise.resolve();
  }

  let completed = 0;
  const total = urls.length;

  return new Promise((resolve) => {
    const markDone = () => {
      completed += 1;
      onProgress?.(completed / total);
      if (completed >= total) {
        resolve();
      }
    };

    for (const url of urls) {
      if (preloadedSet.has(url)) {
        markDone();
        continue;
      }

      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        preloadedSet.add(url);
        markDone();
      };
      img.onerror = () => {
        markDone();
      };
      img.src = url;
    }
  });
}

/**
 * Silently warms up below-the-fold and secondary-route images during browser idle time.
 */
export function warmImageCache(urls: string[] = BACKGROUND_WARM_IMAGES): () => void {
  let cancelled = false;
  let idleId: number | undefined;
  let timeoutId: number | undefined;

  const run = () => {
    if (cancelled) return;
    void preloadImages(urls);
  };

  if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
    idleId = window.requestIdleCallback(run, { timeout: 2200 });
  } else if (typeof globalThis !== 'undefined') {
    timeoutId = globalThis.setTimeout(run, 800) as unknown as number;
  }

  return () => {
    cancelled = true;
    if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(idleId);
    }
    if (timeoutId !== undefined) {
      globalThis.clearTimeout(timeoutId);
    }
  };
}
