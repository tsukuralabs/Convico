import { motion } from 'motion/react';
import { GENRES } from '../data/genresData';
import { GENRE_ICONS } from '../constants/storiesConstants';
import type { GenreSlug } from '../types/story.types';

interface StoriesFilterBarProps {
  selectedGenre: 'all' | GenreSlug;
  onSelectGenre: (genre: 'all' | GenreSlug) => void;
}

export default function StoriesFilterBar({
  selectedGenre,
  onSelectGenre,
}: StoriesFilterBarProps) {
  return (
    <section className="mx-auto max-w-[1360px] px-5 py-3 sm:px-8 lg:px-12">
      <div className="border-y border-white/[0.08] py-4">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-0.5 lg:flex-wrap lg:overflow-visible">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelectGenre('all')}
            className={`relative shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors ${selectedGenre === 'all'
              ? 'border-transparent text-[#09080C]'
              : 'border-white/[0.12] bg-[#111017] text-white/75 hover:border-[#B892F2]/60 hover:text-white'
              }`}
          >
            {selectedGenre === 'all' && (
              <motion.span
                layoutId="activeGenrePill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="pointer-events-none absolute -inset-px rounded-full border border-white bg-white"
              />
            )}
            <span className="relative z-10">All Genres</span>
          </motion.button>

          {GENRES.map((genre) => {
            const Icon = GENRE_ICONS[genre.slug];
            const active = selectedGenre === genre.slug;
            return (
              <motion.button
                key={genre.slug}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectGenre(genre.slug)}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${active
                  ? 'border-transparent text-[#09080C]'
                  : 'border-white/[0.12] bg-[#111017] text-white/75 hover:border-[#B892F2]/60 hover:text-white'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeGenrePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="pointer-events-none absolute -inset-px rounded-full border border-white bg-white"
                  />
                )}
                <Icon
                  className="relative z-10 h-3.5 w-3.5 shrink-0"
                  style={{ color: active ? '#09080C' : genre.accentHex }}
                />
                <span className="relative z-10">{genre.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
