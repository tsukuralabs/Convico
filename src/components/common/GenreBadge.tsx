import { Link } from 'react-router-dom';
import { getGenreBySlug } from '../../data/genres';
import type { GenreSlug } from '../../types/story';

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
  const accent = genre?.accentHex ?? '#F0B26A';

  const classes = subtle
    ? 'inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8E8E98] transition-colors hover:text-white'
    : 'inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white';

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
