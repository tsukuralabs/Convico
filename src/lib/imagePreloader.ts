export const CRITICAL_HOME_IMAGES = [
  '/images/hero-eclipse-castle.webp',
  '/images/showcase/fantasy.webp',
  '/images/showcase/scifi.webp',
  '/images/showcase/thriller.webp',
  '/images/showcase/romance.webp',
];

const SECONDARY_SITE_IMAGES = [
  '/images/innovation-portal.webp',
  '/images/innovation-portrait.webp',
  '/images/innovation-spire.webp',
  '/images/stories/fake-sun.webp',
  '/images/stories/aakhri-dragon-ka-waaris.webp',
  '/images/stories/maa-darwaza-mat-kholna.webp',
  '/images/stories/room-service-receipt.webp',
  '/images/stories/bolne-se-pehle.webp',
  '/images/stories/aakhri-signal.webp',
  '/images/stories/saat-tasveerein.webp',
  '/images/stories/glass-planet-explorers.webp',
  '/images/stories/aaine-ki-riyasat.webp',
  '/images/stories/chaar-minute-ka-gap.webp',
  '/images/stories/memory-ka-backup.webp',
  '/images/stories/glitch-in-2029.webp',
  '/images/stories/the-missing-floor.webp',
  '/images/stories/shaadi-ka-plus-one.webp',
  '/images/stories/cloud-colony-27.webp',
  '/images/stories/shaadi-dushman-se.webp',
  '/images/stories/crash-island-ka-gaddar.webp',
  '/images/stories/do-signature.webp',
  '/images/showcase/waqt-ka-chor.webp',
  '/images/showcase/crash-island.webp',
  '/images/showcase/cta-phone.webp',
  '/images/experience-journal.webp',
  '/images/cta-eclipse-horizon.webp',
];

const preloadedSet = new Set<string>();

export function preloadImage(src: string, priority: 'high' | 'low' = 'low'): Promise<void> {
  if (!src || preloadedSet.has(src)) return Promise.resolve();
  preloadedSet.add(src);

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority: string }).fetchPriority = priority;
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function preloadImages(
  srcs: string[],
  onProgress?: (progress: number) => void
): Promise<void> {
  if (srcs.length === 0) {
    onProgress?.(1);
    return Promise.resolve();
  }
  let completed = 0;
  return Promise.all(
    srcs.map((src) =>
      preloadImage(src, 'high').finally(() => {
        completed += 1;
        onProgress?.(completed / srcs.length);
      })
    )
  ).then(() => undefined);
}

export function warmImageCache(): () => void {
  if (typeof window === 'undefined') return () => undefined;

  let cancelled = false;
  let idleId: number | undefined;
  let timeoutId: number | undefined;

  const warmSecondary = () => {
    if (cancelled) return;
    SECONDARY_SITE_IMAGES.forEach((src) => {
      void preloadImage(src, 'low');
    });
  };

  if (typeof window.requestIdleCallback === 'function') {
    idleId = window.requestIdleCallback(warmSecondary, { timeout: 1500 });
  } else {
    timeoutId = globalThis.setTimeout(warmSecondary, 400) as unknown as number;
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
