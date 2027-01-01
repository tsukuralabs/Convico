import { useEffect, useRef, useState, type CSSProperties } from 'react';

interface PreloadImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  /** Eager high-priority loading for hero & above-the-fold artwork. */
  priority?: boolean;
  /** Optional fallback image URL if primary fails. */
  fallbackSrc?: string;
  /** Extra classes for the dark shimmer placeholder shown while downloading. */
  skeletonClassName?: string;
}

const decodedUrlCache = new Set<string>();

/**
 * Image component with an integrated dark obsidian shimmer skeleton
 * that skips the fade/skeleton completely when the URL was already loaded.
 */
export default function PreloadImage({
  src,
  alt,
  className = '',
  style,
  priority = false,
  fallbackSrc,
  skeletonClassName = '',
}: PreloadImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(() => priority || decodedUrlCache.has(src));

  useEffect(() => {
    setCurrentSrc(src);
    if (priority || decodedUrlCache.has(src)) {
      setLoaded(true);
      return;
    }
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      decodedUrlCache.add(src);
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, priority]);

  const handleLoad = () => {
    decodedUrlCache.add(currentSrc);
    setLoaded(true);
  };

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className={`img-skeleton pointer-events-none absolute inset-0 ${skeletonClassName}`}
        />
      )}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        style={style}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={handleLoad}
        onError={() => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          } else {
            setLoaded(true);
          }
        }}
        className={`${className} transition-opacity duration-300 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
