import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../../config/appConfig';
import { getGenreBySlug } from '../data/genresData';
import {
  COLLECTION_LABELS,
  COLLECTION_ORDER,
  STORIES,
  getStoriesByCollection,
} from '../data/storiesData';
import { CATALOG_STATS, fetchLiveStories } from '../services/storiesApi';
import { useStoryFilters } from '../hooks/useStoryFilters';
import ParallaxLayer from '../../../components/motion/ParallaxLayer';
import ScrollReveal from '../../../components/motion/ScrollReveal';
import PosterCarousel from '../components/PosterCarousel';
import StoryCard from '../components/StoryCard';
import StoriesHeroCarousel from '../components/StoriesHeroCarousel';
import StoriesFilterBar from '../components/StoriesFilterBar';

interface StoriesPageProps {
  onJumpToDemo?: (storyId: string) => void;
}

export default function StoriesPage({ onJumpToDemo }: StoriesPageProps) {
  const [liveCatalog, setLiveCatalog] = useState(STORIES);
  useEffect(() => {
    const controller = new AbortController();
    void fetchLiveStories(controller.signal).then((stories) => {
      if (!controller.signal.aborted) setLiveCatalog(stories);
    });
    return () => controller.abort();
  }, []);

  const {
    query,
    setQuery,
    selectedGenre,
    setSelectedGenre,
    onlyPlayable,
    setOnlyPlayable,
    isFiltering,
    filteredStories,
    clearSearchQuery,
    clearFilters,
  } = useStoryFilters();

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-20 sm:pb-20 sm:pt-22">
      <StoriesHeroCarousel onJumpToDemo={onJumpToDemo} />

      {/* Real catalog trust bar + direct Google Play conversion CTA */}
      <section className="mx-auto max-w-[1360px] px-5 pt-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-[13px]">
            <span className="font-semibold text-white">
              {CATALOG_STATS.publishedLabel} published originals
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="text-white/65">
              {CATALOG_STATS.totalCatalogLabel} total story catalog
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="text-white/65">{CATALOG_STATS.languagesLabel}</span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="text-[#D4B8FF]">
              Showing {liveCatalog.length} featured picks below
            </span>
          </div>
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B892F2] px-4 py-1.5 text-xs font-semibold text-[#09080C] transition-colors hover:bg-[#CCAFF7]"
          >
            Play all on Google Play
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <StoriesFilterBar
        query={query}
        onQueryChange={setQuery}
        onClearQuery={clearSearchQuery}
        selectedGenre={selectedGenre}
        onSelectGenre={setSelectedGenre}
        onlyPlayable={onlyPlayable}
        onOnlyPlayableChange={setOnlyPlayable}
      />

      {/* Main Catalog: Horizontal carousels OR filtered poster grid */}
      <section className="relative overflow-x-clip mx-auto max-w-[1360px] px-5 pt-4 sm:px-8 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 40% 30% at 8% 12%, rgba(184,146,242,0.09) 0%, transparent 72%), radial-gradient(ellipse 42% 32% at 94% 52%, rgba(155,110,224,0.08) 0%, transparent 72%)',
          }}
        />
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
              <ParallaxLayer offsetPx={14}>
                <PosterCarousel
                  id="shelf-featured"
                  title="Stories Worth Discovering"
                  subtitle="Featured interactive worlds ready to explore."
                >
                  {[
                    ...liveCatalog.filter((s) => s.isFeatured),
                    ...liveCatalog.filter((s) => !s.isFeatured),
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

              {COLLECTION_ORDER.map((key, idx) => {
                const meta = COLLECTION_LABELS[key];
                const stories = getStoriesByCollection(key);
                if (stories.length === 0) return null;

                return (
                  <ParallaxLayer
                    key={key}
                    offsetPx={idx % 2 === 0 ? -14 : 14}
                    className="story-shelf-cv"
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
