import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Compass,
  Drama,
  Ghost,
  Heart,
  Info,
  MessageSquare,
  Orbit,
  Play,
  Search,
  ShieldAlert,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { GENRES, getGenreBySlug } from '../data/genres';
import {
  COLLECTION_LABELS,
  COLLECTION_ORDER,
  STORIES,
  getFeaturedStories,
  getStoriesByCollection,
} from '../data/stories';
import type { GenreSlug } from '../types/story';
import ParallaxLayer from '../components/common/ParallaxLayer';
import PosterCarousel from '../components/common/PosterCarousel';
import PreloadImage from '../components/common/PreloadImage';
import ScrollReveal from '../components/common/ScrollReveal';
import StoryCard from '../components/common/StoryCard';
import WordReveal from '../components/common/WordReveal';

interface StoriesPageProps {
  onJumpToDemo?: (storyId: string) => void;
}

const GENRE_ICONS: Record<GenreSlug, LucideIcon> = {
  fantasy: Sparkles,
  romance: Heart,
  drama: Drama,
  'psychological-horror': Ghost,
  crime: ShieldAlert,
  mystery: Search,
  thriller: Zap,
  adventure: Compass,
  'sci-fi': Orbit,
};

export default function StoriesPage({ onJumpToDemo }: StoriesPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = (searchParams.get('q') ?? '').trim();
  const [query, setQuery] = useState(initialQuery);
  const [selectedGenre, setSelectedGenre] = useState<'all' | GenreSlug>('all');
  const [onlyPlayable, setOnlyPlayable] = useState(false);

  const heroPool = useMemo(
    () => getFeaturedStories().filter((s) => s.demoAvailable).slice(0, 5),
    []
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setQuery((searchParams.get('q') ?? '').trim());
  }, [searchParams]);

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

  const isFiltering =
    selectedGenre !== 'all' || onlyPlayable || query.trim().length > 0;

  const filteredStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (selectedGenre !== 'all' && !story.genres.includes(selectedGenre)) {
        return false;
      }
      if (onlyPlayable && !story.demoAvailable) {
        return false;
      }
      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        (story.subtitle?.toLowerCase().includes(q) ?? false) ||
        story.shortDescription.toLowerCase().includes(q) ||
        story.tags.some((t) => t.toLowerCase().includes(q)) ||
        story.genres.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [query, selectedGenre, onlyPlayable]);

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
    setQuery('');
    setSelectedGenre('all');
    setOnlyPlayable(false);
  };

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-20 sm:pb-20 sm:pt-22">
      {/* Netflix-style Featured Story Bento */}
      <section className="mx-auto grid max-w-[1360px] gap-6 px-5 pb-4 pt-3 sm:px-8 lg:grid-cols-12 lg:gap-7 lg:px-12">
        <div
          ref={heroCardRef}
          className="relative aspect-[16/10] overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#111017] sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:min-h-[410px] xl:col-span-9"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ParallaxLayer
            yPercent={7}
            scale={1.14}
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
                alt={story.title}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
                  idx === activeIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </ParallaxLayer>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(9,8,12,0.94) 0%, rgba(9,8,12,0.38) 50%, rgba(9,8,12,0.22) 100%)',
            }}
          />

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
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-6 bg-[#C3A2F7]'
                    : 'w-1.5 bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8 lg:p-10">
            <div className="min-w-0 max-w-xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/85">
                <span className="rounded-full bg-[#B892F2]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#D4B8FF]">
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

              <div className="mt-5 flex flex-wrap items-center gap-3">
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

          <div className="flex flex-1 flex-col justify-between gap-3.5">
            {sideStories.map((story) => {
              const genre = getGenreBySlug(story.primaryGenre);
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => onJumpToDemo?.(story.id)}
                  className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-transparent p-1.5 text-left transition-all hover:border-white/10 hover:bg-white/[0.04]"
                >
                  <div className="relative h-[78px] w-[124px] shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#15131E]">
                    <PreloadImage
                      src={story.coverImage}
                      alt={story.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-white/75">
                        {genre?.name ?? story.primaryGenre}
                      </span>
                    </div>
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/50">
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

      {/* Genre pill strip + search + preview toggle */}
      <section className="mx-auto max-w-[1360px] px-5 py-3 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-y border-white/[0.08] py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto py-0.5">
            <button
              type="button"
              onClick={() => setSelectedGenre('all')}
              className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                selectedGenre === 'all'
                  ? 'border-white bg-white text-[#09080C]'
                  : 'border-white/[0.12] bg-[#111017] text-white/75 hover:border-[#B892F2]/60 hover:text-white'
              }`}
            >
              All Genres
            </button>

            {GENRES.map((genre) => {
              const Icon = GENRE_ICONS[genre.slug];
              const active = selectedGenre === genre.slug;
              return (
                <button
                  key={genre.slug}
                  type="button"
                  onClick={() => setSelectedGenre(genre.slug)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'border-white bg-white text-[#09080C]'
                      : 'border-white/[0.12] bg-[#111017] text-white/75 hover:border-[#B892F2]/60 hover:text-white'
                  }`}
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: active ? '#09080C' : genre.accentHex }}
                  />
                  <span>{genre.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111017] px-3.5 py-1.5 focus-within:border-[#B892F2]">
              <Search className="h-3.5 w-3.5 text-white/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stories…"
                aria-label="Search stories"
                className="w-36 bg-transparent text-xs text-white placeholder-white/40 focus:outline-none sm:w-44"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSearchParams({}, { replace: true });
                  }}
                  aria-label="Clear search"
                  className="cursor-pointer text-white/50 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-white/65">
              <input
                type="checkbox"
                checked={onlyPlayable}
                onChange={(e) => setOnlyPlayable(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#B892F2]"
              />
              Previews only
            </label>
          </div>
        </div>
      </section>

      {/* Main Catalog: Netflix horizontal carousels OR filtered poster grid */}
      <section className="relative overflow-x-clip mx-auto max-w-[1360px] px-5 pt-4 sm:px-8 lg:px-12">
        {/* Subtle unified lavender parallax depth glows behind catalog shelves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <ParallaxLayer offsetPx={-60} className="absolute -left-24 top-20">
            <div className="h-80 w-80 rounded-full bg-[#B892F2]/[0.07] blur-[110px]" />
          </ParallaxLayer>
          <ParallaxLayer offsetPx={55} className="absolute -right-24 top-[48%]">
            <div className="h-80 w-80 rounded-full bg-[#9B6EE0]/[0.06] blur-[110px]" />
          </ParallaxLayer>
        </div>
        <div className="relative z-10">
        {isFiltering ? (
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-white/75">
                Showing <span className="font-semibold text-white">{filteredStories.length}</span>{' '}
                {filteredStories.length === 1 ? 'story' : 'stories'}
                {selectedGenre !== 'all' && (
                  <>
                    {' '}
                    in <span className="text-[#C3A2F7]">{getGenreBySlug(selectedGenre)?.name}</span>
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer text-xs font-medium text-[#C3A2F7] hover:underline"
              >
                Reset filters
              </button>
            </div>

            {filteredStories.length === 0 ? (
              <div className="rounded-3xl border border-white/[0.08] bg-[#111017] py-20 text-center">
                <p className="font-display text-3xl font-medium text-white">
                  No matching stories
                </p>
                <p className="mt-2 text-sm text-white/55">
                  Clear your filters to browse every genre and collection.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 cursor-pointer rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#09080C]"
                >
                  Show all stories
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
                {filteredStories.map((story, idx) => (
                  <ScrollReveal
                    key={story.id}
                    delayMs={(idx % 5) * 55}
                    className="w-full [&>article]:w-full"
                  >
                    <StoryCard
                      story={story}
                      poster
                      onPlayPreview={onJumpToDemo}
                    />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {/* Stories Worth Discovering shelf */}
            <ParallaxLayer offsetPx={14}>
              <PosterCarousel
                id="shelf-featured"
                title="Stories Worth Discovering"
                subtitle="Featured interactive worlds ready to explore."
              >
                {[
                  ...STORIES.filter((s) => s.isFeatured),
                  ...STORIES.filter((s) => !s.isFeatured),
                ].map((story) => (
                  <StoryCard
                    key={`featured-${story.id}`}
                    story={story}
                    poster
                    onPlayPreview={onJumpToDemo}
                  />
                ))}
              </PosterCarousel>
            </ParallaxLayer>

            {/* Stacked Collection shelves */}
            {COLLECTION_ORDER.map((key, idx) => {
              const meta = COLLECTION_LABELS[key];
              const stories = getStoriesByCollection(key);
              if (stories.length === 0) return null;

              return (
                <ParallaxLayer
                  key={key}
                  offsetPx={idx % 2 === 0 ? -14 : 14}
                >
                  <PosterCarousel
                    id={`collection-${key}`}
                    title={meta.title}
                    subtitle={meta.subtitle}
                  >
                    {stories.map((story) => (
                      <StoryCard
                        key={`${key}-${story.id}`}
                        story={story}
                        poster
                        onPlayPreview={onJumpToDemo}
                      />
                    ))}
                  </PosterCarousel>
                </ParallaxLayer>
              );
            })}
          </div>
        )}
        </div>
      </section>
    </main>
  );
}
