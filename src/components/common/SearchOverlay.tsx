import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowUpRight, Sparkles } from 'lucide-react';
import { STORIES } from '../../data/stories';
import { CHARACTERS } from '../../data/characters';
import { getGenreBySlug } from '../../data/genres';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Custom Convico story-lens search icon: delicate optical lens with a small
 * narrative spark inside, matched to the obsidian storytelling aesthetic.
 */
export function StorySearchIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="10.8"
        cy="10.8"
        r="6.8"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M16 16l4.2 4.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M10.8 7.8l.65 2.05 2.05.65-2.05.65-.65 2.05-.65-2.05-2.05-.65 2.05-.65.65-2.05z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const { matchedStories, matchedCharacters } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedStories: STORIES.filter((s) => s.isFeatured).slice(0, 4),
        matchedCharacters: CHARACTERS.slice(0, 4),
      };
    }

    return {
      matchedStories: STORIES.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          (s.subtitle?.toLowerCase().includes(q) ?? false) ||
          s.shortDescription.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 5),
      matchedCharacters: CHARACTERS.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.role.toLowerCase().includes(q) ||
          c.storyTitle.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  if (!open) return null;

  const goTo = (path: string) => {
    onClose();
    navigate(path);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      goTo(`/stories?q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Search Convico stories and characters"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.12] bg-[#111017]/92 backdrop-blur-xl">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-white/[0.1] px-5 py-4"
        >
          <StorySearchIcon className="h-5 w-5 shrink-0 text-[#C3A2F7]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories, genres, or characters…"
            aria-label="Search stories, genres, or characters"
            className="w-full min-w-0 bg-transparent text-sm text-white placeholder-white/45 focus:outline-none sm:text-[15px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {matchedStories.length === 0 && matchedCharacters.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-white">No matches found</p>
              <p className="mt-1 text-xs text-white/50">
                Try searching a genre like “fantasy”, “crime”, or a character name.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {matchedStories.length > 0 && (
                <div>
                  <p className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                    {query.trim() ? 'Stories' : 'Featured Worlds'}
                  </p>
                  <div className="space-y-1">
                    {matchedStories.map((story) => {
                      const genre = getGenreBySlug(story.primaryGenre);
                      return (
                        <button
                          key={story.id}
                          type="button"
                          onClick={() => goTo(`/stories/${story.slug}`)}
                          className="group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl p-2 text-left transition-colors hover:bg-white/[0.07]"
                        >
                          <img
                            src={story.coverImage}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-white">
                              {story.title}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-white/55">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{
                                  backgroundColor: genre?.accentHex ?? '#B892F2',
                                }}
                              />
                              {genre?.name ?? story.primaryGenre}
                              {story.demoAvailable && (
                                <span className="ml-1 inline-flex items-center gap-0.5 text-[#C3A2F7]">
                                  · <Sparkles className="h-2.5 w-2.5" /> Preview
                                </span>
                              )}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30 transition-colors group-hover:text-white" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {matchedCharacters.length > 0 && (
                <div>
                  <p className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                    Characters
                  </p>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {matchedCharacters.map((char) => (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() => goTo(`/characters/${char.slug}`)}
                        className="group flex cursor-pointer items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-white/[0.07]"
                      >
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-black/45 font-display text-xs font-bold text-white"
                          style={{ borderColor: `${char.accentHex}88` }}
                        >
                          {char.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-white">
                            {char.name}
                          </p>
                          <p className="truncate text-[11px] text-white/50">
                            {char.storyTitle}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-2.5 text-[11px] text-white/45">
          <span>Press Enter to see all matching stories</span>
          <span className="font-mono">ESC</span>
        </div>
      </div>
    </div>
  );
}
