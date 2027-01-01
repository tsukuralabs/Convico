import { Search, X } from 'lucide-react';
import { GENRES } from '../data/genresData';
import { GENRE_ICONS } from '../constants/storiesConstants';
import type { GenreSlug } from '../types/story.types';

interface StoriesFilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClearQuery: () => void;
  selectedGenre: 'all' | GenreSlug;
  onSelectGenre: (genre: 'all' | GenreSlug) => void;
  onlyPlayable: boolean;
  onOnlyPlayableChange: (value: boolean) => void;
}

export default function StoriesFilterBar({
  query,
  onQueryChange,
  onClearQuery,
  selectedGenre,
  onSelectGenre,
  onlyPlayable,
  onOnlyPlayableChange,
}: StoriesFilterBarProps) {
  return (
    <section className="mx-auto max-w-[1360px] px-5 py-3 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-4 border-y border-white/[0.08] py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto py-0.5">
          <button
            type="button"
            onClick={() => onSelectGenre('all')}
            className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all ${selectedGenre === 'all'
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
                onClick={() => onSelectGenre(genre.slug)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${active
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

        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111017] px-3.5 py-1.5 focus-within:border-[#B892F2]">
            <Search className="h-3.5 w-3.5 text-white/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search stories…"
              aria-label="Search stories"
              className="w-36 bg-transparent text-xs text-white placeholder-white/40 focus:outline-none sm:w-44"
            />
            {query && (
              <button
                type="button"
                onClick={onClearQuery}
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
              onChange={(e) => onOnlyPlayableChange(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#B892F2]"
            />
            Previews only
          </label>
        </div>
      </div>
    </section>
  );
}
