import { Link } from 'react-router-dom';
import {
  Sparkles,
  Heart,
  Drama,
  Ghost,
  ShieldAlert,
  Search,
  Zap,
  Compass,
  Orbit,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { GENRES } from '../../data/genres';
import type { GenreSlug } from '../../types/story';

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

/**
 * Section 02 — Explore by Genre.
 * Compact "Find by genre" horizontal pill strip directly matching the reference screenshot.
 */
export default function GenreWorldsSection() {
  return (
    <section
      id="genres"
      className="bg-[#070709] py-5"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3.5 px-5 sm:px-7 md:flex-row md:items-center md:gap-5 lg:px-10">
        <p className="shrink-0 text-[13px] font-semibold leading-tight text-white/90 md:w-20">
          Find by
          <br className="hidden md:block" /> genre
        </p>

        <div className="no-scrollbar flex flex-1 items-center gap-2.5 overflow-x-auto py-1">
          {GENRES.map((genre) => {
            const Icon = GENRE_ICONS[genre.slug];
            return (
              <Link
                key={genre.slug}
                to={`/stories/${genre.slug}`}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.12] bg-[#0F0F14] px-4 py-2 text-[12.5px] font-medium text-[#E4E4EC] transition-all hover:border-white/35 hover:bg-[#191922] hover:text-white"
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0 transition-colors"
                  style={{ color: genre.accentHex }}
                />
                <span>{genre.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
