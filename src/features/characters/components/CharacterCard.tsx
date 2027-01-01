import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import type { Character } from '../types/character.types';
import PreloadImage from '../../../components/common/PreloadImage';

interface CharacterCardProps {
  character: Character;
  onTalk?: (storyId: string) => void;
  poster?: boolean;
}

/**
 * Clean streaming-style character portrait poster.
 * Uses tight subject framing for figure art and an atmospheric crest plate for scenes.
 */
export default function CharacterCard({
  character,
  onTalk,
  poster = false,
}: CharacterCardProps) {
  return (
    <article
      className={`group flex flex-col ${
        poster ? 'w-[178px] shrink-0 snap-start sm:w-[196px] lg:w-[204px]' : 'h-full'
      }`}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-[18px] bg-[#111017] ring-1 ring-white/[0.08] transition-all duration-300 group-hover:ring-[#B892F2]/45">
        <Link
          to={`/characters/${character.slug}`}
          className="block h-full w-full"
          aria-label={`Meet ${character.name} from ${character.storyTitle}`}
        >
          <PreloadImage
            src={character.portraitImage}
            alt={character.name}
            style={{ objectPosition: character.portraitPosition ?? '50% 40%' }}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
              character.portraitMode === 'scene'
                ? 'brightness-[0.65] contrast-[1.08]'
                : 'brightness-[0.94]'
            }`}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                character.portraitMode === 'scene'
                  ? 'radial-gradient(circle at 50% 34%, rgba(9,8,12,0.16) 0%, rgba(9,8,12,0.72) 72%, rgba(9,8,12,0.96) 100%)'
                  : 'linear-gradient(to top, rgba(9,8,12,0.94) 0%, rgba(9,8,12,0.2) 52%, rgba(9,8,12,0.08) 100%)',
            }}
          />

          {character.portraitMode === 'scene' && (
            <div className="pointer-events-none absolute inset-x-0 top-[24%] flex flex-col items-center justify-center">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full border bg-black/50 font-display text-lg font-bold tracking-wide text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
                style={{ borderColor: `${character.accentHex}99` }}
              >
                {character.initials}
              </div>
            </div>
          )}

          <div className="absolute inset-x-3.5 bottom-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
              {character.role}
            </p>
            <h3 className="font-display mt-0.5 text-[20px] font-bold leading-tight text-white">
              {character.name}
            </h3>
          </div>
        </Link>

        {character.demoAvailable && onTalk && (
          <button
            type="button"
            onClick={() => onTalk(character.storyId)}
            aria-label={`Chat with ${character.name}`}
            className="absolute right-2.5 top-2.5 flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#09080C]"
          >
            <MessageSquare className="h-2.5 w-2.5" />
            Chat
          </button>
        )}
      </div>

      <div className="mt-2.5 px-0.5">
        <Link to={`/stories/${character.storySlug}`} className="block">
          <p className="truncate text-[13px] font-medium text-[#F4F2F8] transition-colors group-hover:text-[#D4B8FF]">
            {character.storyTitle}
          </p>
        </Link>
        <p className="mt-0.5 line-clamp-1 text-[11.5px] italic text-white/50">
          {character.introDialogue}
        </p>
      </div>
    </article>
  );
}
