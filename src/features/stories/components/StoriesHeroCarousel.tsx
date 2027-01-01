import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, MessageSquare, Play } from 'lucide-react';
import { getGenreBySlug } from '../data/genresData';
import { STORIES, getFeaturedStories } from '../data/storiesData';
import ParallaxLayer from '../../../components/motion/ParallaxLayer';
import PreloadImage from '../../../components/common/PreloadImage';
import WordReveal from '../../../components/motion/WordReveal';

interface StoriesHeroCarouselProps {
  onJumpToDemo?: (storyId: string) => void;
}

export default function StoriesHeroCarousel({
  onJumpToDemo,
}: StoriesHeroCarouselProps) {
  const heroPool = useMemo(
    () => getFeaturedStories().filter((s) => s.demoAvailable).slice(0, 5),
    []
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || heroPool.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroPool.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, heroPool.length]);

  const heroCardRef = useRef<HTMLDivElement | null>(null);
  const activeStory = heroPool[activeIndex] ?? heroPool[0] ?? STORIES[0];
  const activeGenre = getGenreBySlug(activeStory.primaryGenre);
  const sideStories = heroPool.filter((s) => s.id !== activeStory.id).slice(0, 3);

  return (
    <section className="mx-auto grid max-w-[1360px] gap-6 px-5 pb-4 pt-3 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
      <div
        ref={heroCardRef}
        className="relative aspect-[16/10] overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#111017] sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:min-h-[410px] xl:col-span-9"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ParallaxLayer
          yPercent={5}
          scale={1.12}
          triggerRef={heroCardRef}
          start="top top"
          end="bottom top"
          scrub={0.7}
          className="pointer-events-none absolute inset-0"
        >
          {heroPool.map((story, idx) => (
            <img
              key={story.id}
              src={story.coverImage}
              alt=""
              aria-hidden="true"
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center blur-2xl transition-opacity duration-500 ${idx === activeIndex ? 'opacity-55' : 'opacity-0'
                }`}
            />
          ))}
        </ParallaxLayer>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(9,8,12,0.96) 0%, rgba(9,8,12,0.82) 48%, rgba(9,8,12,0.42) 100%), linear-gradient(to top, rgba(9,8,12,0.92) 0%, rgba(9,8,12,0.22) 55%, rgba(9,8,12,0.35) 100%)',
          }}
        />

        {/* Cinema split focal poster (uncropped 3:4 real cover art) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-6 top-6 hidden items-center md:flex lg:right-10"
        >
          <div className="relative aspect-[3/4] h-full max-h-[360px] overflow-hidden rounded-2xl border border-white/15 bg-[#0E0D14] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]">
            {heroPool.map((story, idx) => (
              <img
                key={`poster-${story.id}`}
                src={story.coverImage}
                alt={story.title}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${idx === activeIndex ? 'opacity-100' : 'opacity-0'
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Carousel dots */}
        <div className="absolute left-6 top-6 flex items-center gap-2 sm:left-8 sm:top-7">
          {heroPool.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              aria-label={`Show featured story: ${story.title}`}
              onClick={() => {
                setActiveIndex(idx);
                setPaused(true);
              }}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${idx === activeIndex
                ? 'w-6 bg-[#C3A2F7]'
                : 'w-1.5 bg-white/40 hover:bg-white/75'
                }`}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8 md:pr-[290px] lg:p-10 lg:pr-[340px]">
          <div className="min-w-0 max-w-xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/85">
              <span className="rounded-full bg-[#B892F2]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#D4B8FF]">
                Featured Original
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: activeGenre?.accentHex ?? '#B892F2' }}
              />
              <span>{activeGenre?.name ?? activeStory.primaryGenre}</span>
              {activeStory.languageHint && (
                <>
                  <span className="text-white/35">·</span>
                  <span className="text-white/70">
                    {activeStory.languageHint.split('/')[0].trim()}
                  </span>
                </>
              )}
            </div>

            <WordReveal
              as="h1"
              immediate
              resetKey={activeStory.id}
              text={activeStory.title}
              staggerMs={46}
              className="font-display mt-2.5 text-4xl font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-5xl lg:text-[54px]"
            />

            <WordReveal
              as="p"
              immediate
              resetKey={`desc-${activeStory.id}`}
              text={activeStory.shortDescription}
              staggerMs={16}
              baseDelayMs={120}
              className="mt-2.5 line-clamp-2 max-w-lg text-sm leading-relaxed text-white/78"
            />

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onJumpToDemo?.(activeStory.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#09080C] transition-all hover:scale-[1.02] hover:bg-[#F3EEFC]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Play Preview
              </button>
              <Link
                to={`/stories/${activeStory.slug}`}
                className="glass-outline-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Info className="h-3.5 w-3.5" />
                More Info
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onJumpToDemo?.(activeStory.id)}
            aria-label={`Play ${activeStory.title} interactive preview`}
            className="group hidden h-18 w-18 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-[#B892F2] hover:bg-[#B892F2] hover:text-[#09080C] sm:flex"
          >
            <Play className="ml-1 h-7 w-7 stroke-[1.75]" />
          </button>
        </div>
      </div>

      {/* Right rail: Playable now */}
      <aside className="flex flex-col justify-between lg:col-span-4 xl:col-span-3">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-medium text-white">
            Playable now
          </h2>
          <span className="text-[11px] font-medium text-white/50">
            3-turn preview
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4">
          {sideStories.map((story) => {
            const genre = getGenreBySlug(story.primaryGenre);
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => onJumpToDemo?.(story.id)}
                className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-transparent p-1.5 text-left transition-all hover:border-white/10 hover:bg-white/[0.04]"
              >
                <div className="relative h-[88px] w-[66px] shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#15131E]">
                  <PreloadImage
                    src={story.coverImage}
                    alt={story.title}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/28 transition-colors group-hover:bg-black/15" />
                  <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/45 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[14.5px] font-semibold text-white">
                    {story.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-white/75">
                      {genre?.name ?? story.primaryGenre}
                    </span>
                  </div>
                  <p className="mt-1.5 flex items-center gap-2 text-[11px] text-white/50">
                    <MessageSquare className="h-3 w-3 text-[#C3A2F7]" />
                    Tap to start scene
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </section>
  );
}
