import { Link } from 'react-router-dom';
import { getGenreBySlug } from '../data/genresData';
import type { GenreSlug } from '../types/story.types';

interface GenreBadgeProps {
  slug: GenreSlug;
  interactive?: boolean;
  subtle?: boolean;
}

export default function GenreBadge({
  slug,
  interactive = false,
  subtle = false,
}: GenreBadgeProps) {
  const genre = getGenreBySlug(slug);
  const label = genre?.name ?? slug;
  const accent = genre?.accentHex ?? '#B892F2';

  const classes = subtle
    ? 'link-hover inline-flex items-center gap-2 text-[11px] font-medium text-white/55'
    : 'inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C3A2F7]/65 hover:bg-[#B892F2]/15 hover:text-white';

  const inner = (
    <>
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      {label}
    </>
  );

  if (interactive) {
    return (
      <Link to={`/stories/${slug}`} className={classes}>
        {inner}
      </Link>
    );
  }

  return <span className={classes}>{inner}</span>;
}
