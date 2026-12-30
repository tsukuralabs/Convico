import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { GENRES } from '../data/genres';
import { STORIES } from '../data/stories';
import type { GenreSlug } from '../types/story';
import StoryCard from '../components/common/StoryCard';
import SectionHeader from '../components/common/SectionHeader';

export default function StoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeQuery = (searchParams.get('q') ?? '').trim();
  const [selectedGenre, setSelectedGenre] = useState<'all' | GenreSlug>('all');
  const [onlyPlayable, setOnlyPlayable] = useState(false);

  const filteredStories = useMemo(() => {
    const q = activeQuery.toLowerCase();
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
        story.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeQuery, selectedGenre, onlyPlayable]);

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
    setSelectedGenre('all');
    setOnlyPlayable(false);
  };

  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-7 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Catalogue"
            title="All stories"
            description="Sample concepts across every Convico genre — filter by world or jump into a preview."
          />
          <p className="text-xs text-[#8E8E98]">
            {filteredStories.length} / {STORIES.length} sample stories
          </p>
        </div>

        {/* Genre pills + preview filter (no duplicate search bar) */}
        <div className="flex flex-col gap-4 border-b border-white/[0.08] py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <button
              type="button"
              onClick={() => setSelectedGenre('all')}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${selectedGenre === 'all'
                ? 'border-white bg-white text-[#070709]'
                : 'border-white/[0.1] bg-[#121217] text-[#B4B4BE] hover:border-white/30 hover:text-white'
                }`}
            >
              All Genres
            </button>
            {GENRES.map((genre) => {
              const active = selectedGenre === genre.slug;
              return (
                <button
                  key={genre.slug}
                  type="button"
                  onClick={() => setSelectedGenre(genre.slug)}
                  className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${active
                    ? 'border-white bg-white text-[#070709]'
                    : 'border-white/[0.1] bg-[#121217] text-[#B4B4BE] hover:border-white/30 hover:text-white'
                    }`}
                >
                  {genre.name}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-4">
            {activeQuery && (
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-xs text-white hover:border-white/40"
              >
                “{activeQuery}”
                <X className="h-3 w-3 text-white/70" />
              </button>
            )}

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#9A9AA6]">
              <input
                type="checkbox"
                checked={onlyPlayable}
                onChange={(e) => setOnlyPlayable(e.target.checked)}
                className="h-4 w-4 accent-white"
              />
              Interactive previews only
            </label>
          </div>
        </div>

        {filteredStories.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl font-semibold text-white">
              No matching stories
            </p>
            <p className="mt-2 text-sm text-[#8E8E98]">
              Clear your filters or try searching from the header icon.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 cursor-pointer rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#070709]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStories.map((story) => (
              <StoryCard key={story.id} story={story} showHook />
            ))}
          </div>
        )}

        <div className="mt-16 border-t border-white/[0.08] pt-8">
          <p className="eyebrow">Explore by Genre</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {GENRES.map((genre) => (
              <Link
                key={genre.slug}
                to={`/stories/${genre.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#101015] px-4 py-1.5 text-xs font-medium text-[#D1D1DA] transition-colors hover:border-white/35 hover:text-white"
              >
                {genre.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
