import { useRef, useState, useEffect, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import WordReveal from '../../../components/motion/WordReveal';

interface PosterCarouselProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
}

/**
 * Streaming-style horizontal poster shelf with circular `<` `>` arrow controls,
 * matching the reference layout's clean dark rows.
 */
export default function PosterCarousel({
  title,
  subtitle,
  action,
  children,
  id,
}: PosterCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div id={id} className="w-full">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <WordReveal
            as="h2"
            text={title}
            staggerMs={48}
            className="font-display text-[26px] font-medium tracking-[-0.015em] text-white sm:text-[30px]"
          />
          {subtitle && (
            <WordReveal
              as="p"
              text={subtitle}
              staggerMs={16}
              baseDelayMs={100}
              className="mt-1 text-xs text-[#8E8E98] sm:text-[13px]"
            />
          )}
        </div>

        <div className="flex shrink-0 items-center gap-4">
          {action}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              disabled={!canPrev}
              aria-label={`Scroll ${title} left`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#121217] text-white/80 transition-all hover:border-white/30 hover:bg-[#1B1B22] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              disabled={!canNext}
              aria-label={`Scroll ${title} right`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#121217] text-white/80 transition-all hover:border-white/30 hover:bg-[#1B1B22] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateScrollState}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth sm:gap-4"
      >
        {children}
      </div>
    </div>
  );
}
