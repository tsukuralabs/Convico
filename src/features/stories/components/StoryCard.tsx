import { Link } from 'react-router-dom';
import { Play, MessageSquare } from 'lucide-react';
import { getGenreBySlug } from '../data/genresData';
import type { Story } from '../types/story.types';
import PreloadImage from '../../../components/common/PreloadImage';
import TiltCard from '../../../components/motion/TiltCard';

interface StoryCardProps {
  story: Story;
  showHook?: boolean;
  compact?: boolean;
  /** Vertical streaming-style poster card used in carousels */
  poster?: boolean;
  /** Optional handler to launch interactive preview directly from the poster play button */
  onPlayPreview?: (storyId: string) => void;
}

export default function StoryCard({
  story,
  showHook = false,
  compact = false,
  poster = false,
  onPlayPreview,
}: StoryCardProps) {
  const primaryGenre = getGenreBySlug(story.primaryGenre);

  if (poster) {
    return (
      <article className="group w-[178px] shrink-0 snap-start sm:w-[196px] lg:w-[204px]">
        <TiltCard maxTilt={5} glare className="rounded-[18px]">
        <Link
          to={`/stories/${story.slug}`}
          className="relative block aspect-[3/4] overflow-hidden rounded-[18px] bg-[#111017] ring-1 ring-white/[0.08] transition-all duration-300 group-hover:ring-[#B892F2]/45"
        >
          <PreloadImage
            src={story.coverImage}
            alt={story.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(9,8,12,0.55) 0%, rgba(9,8,12,0) 35%, rgba(9,8,12,0) 100%)',
            }}
          />

          {/* Subtle center hover play affordance */}
          {story.demoAvailable && onPlayPreview ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onPlayPreview(story.id);
              }}
              aria-label={`Play interactive preview for ${story.title}`}
              className="absolute inset-0 flex cursor-pointer items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-black/55 text-white backdrop-blur-sm transition-transform hover:scale-110 hover:border-[#B892F2] hover:bg-[#B892F2] hover:text-[#09080C]">
                <Play className="ml-0.5 h-4.5 w-4.5 fill-current" />
              </span>
            </button>
          ) : (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-black/50 text-white backdrop-blur-sm">
                <Play className="ml-0.5 h-4 w-4 fill-white" />
              </span>
            </div>
          )}

          {/* Clean corner badge only — title renders underneath so poster art stays unobstructed */}
          {story.demoAvailable && (
            <div className="pointer-events-none absolute bottom-3 left-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white ring-1 ring-white/20 backdrop-blur-sm">
                <MessageSquare className="h-2.5 w-2.5 text-[#C3A2F7]" />
                Preview
              </span>
            </div>
          )}
        </Link>
        </TiltCard>

        {/* Minimal honest metadata underneath poster */}
        <div className="mt-2.5 px-0.5">
          <div className="flex items-center gap-2 text-[11px] text-[#8E8E98]">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: primaryGenre?.accentHex ?? '#B892F2' }}
            />
            <span className="truncate">{primaryGenre?.name ?? story.primaryGenre}</span>
            {story.languageHint && (
              <>
                <span className="text-white/25">·</span>
                <span className="truncate text-[#A5A5B0]">
                  {story.languageHint.split('/')[0].trim()}
                </span>
              </>
            )}
          </div>
          <Link to={`/stories/${story.slug}`} className="mt-1 block">
            <p className="truncate text-[13.5px] font-medium text-[#F4F2F8] transition-colors group-hover:text-[#D4B8FF]">
              {story.title}
            </p>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/stories/${story.slug}`}
        className={`relative block overflow-hidden rounded-2xl bg-[#111017] ring-1 ring-white/[0.08] transition-all duration-300 group-hover:ring-[#B892F2]/40 ${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
      >
        <PreloadImage
          src={story.coverImage}
          alt={story.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(9,8,12,0.82) 0%, rgba(9,8,12,0.08) 60%)',
          }}
        />
        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: primaryGenre?.accentHex ?? '#B892F2' }}
            />
            {primaryGenre?.name ?? story.primaryGenre}
          </span>
          {story.demoAvailable && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#09080C]">
              <MessageSquare className="h-2.5 w-2.5" />
              Preview
            </span>
          )}
        </div>
      </Link>

      <div className="mt-3 flex flex-1 flex-col px-0.5">
        <Link to={`/stories/${story.slug}`} className="block">
          <h3 className="font-display text-[21px] font-medium leading-snug text-[#F4F2F8] transition-colors group-hover:text-[#D4B8FF]">
            {story.title}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/55">
          {story.shortDescription}
        </p>
        {showHook && (
          <p className="mt-2.5 border-l border-[#B892F2]/35 pl-3 text-[12.5px] italic leading-snug text-white/75">
            {story.openingHook}
          </p>
        )}
      </div>
    </article>
  );
}
