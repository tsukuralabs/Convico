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

/**
 * Image component with an integrated dark obsidian shimmer skeleton
 * that fades cleanly into the decoded image (zero flash when already cached).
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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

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
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          } else {
            setLoaded(true);
          }
        }}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
