import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CHARACTERS } from '../data/charactersData';
import { GENRES } from '../../stories/data/genresData';
import type { GenreSlug } from '../../stories/types/story.types';
import SectionHeader from '../../../components/common/SectionHeader';
import CharacterCard from '../components/CharacterCard';

interface CharactersPageProps {
  onJumpToDemo: (storyId: string) => void;
}

export default function CharactersPage({ onJumpToDemo }: CharactersPageProps) {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<'all' | GenreSlug>('all');
  const [onlyPreview, setOnlyPreview] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((char) => {
      if (selectedGenre !== 'all' && !char.genres.includes(selectedGenre)) {
        return false;
      }
      if (onlyPreview && !char.demoAvailable) return false;
      if (!q) return true;
      return (
        char.name.toLowerCase().includes(q) ||
        char.role.toLowerCase().includes(q) ||
        char.storyTitle.toLowerCase().includes(q) ||
        char.personality.toLowerCase().includes(q)
      );
    });
  }, [query, selectedGenre, onlyPreview]);

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Characters"
            title="People inside the stories"
            description="Every character carries a distinct voice, secret, and reason to message you first. Sample character roster."
          />
          <p className="text-xs text-white/55">
            {filtered.length} / {CHARACTERS.length} characters
          </p>
        </div>

        {/* Search & filters */}
        <div className="border-b border-white/[0.08] py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex h-9 w-full max-w-[260px] items-center gap-2 rounded-full border border-white/[0.12] bg-[#111017] px-3.5 focus-within:border-[#B892F2]">
              <Search className="h-3.5 w-3.5 shrink-0 text-white/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search characters…"
                aria-label="Search characters"
                className="w-full min-w-0 bg-transparent text-xs text-white placeholder-white/40 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="shrink-0 cursor-pointer text-white/50 transition-colors hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-white/65">
              <input
                type="checkbox"
                checked={onlyPreview}
                onChange={(e) => setOnlyPreview(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#B892F2]"
              />
              Interactive chat preview available
            </label>
          </div>

          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedGenre('all')}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedGenre === 'all'
                  ? 'border-white bg-white text-[#09080C]'
                  : 'border-white/[0.12] bg-[#111017] text-white/75 hover:border-[#B892F2]/60 hover:text-white'
              }`}
            >
              All Genres
            </button>
            {GENRES.map((g) => (
              <button
                key={g.slug}
                type="button"
                onClick={() => setSelectedGenre(g.slug)}
                className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedGenre === g.slug
                    ? 'border-white bg-white text-[#09080C]'
                    : 'border-white/[0.12] bg-[#111017] text-white/75 hover:border-[#B892F2]/60 hover:text-white'
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-3xl font-medium text-white">No matching characters</p>
            <p className="mt-2 text-sm text-white/55">
              Clear your search or try a different genre.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedGenre('all');
                setOnlyPreview(false);
              }}
              className="mt-6 cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#09080C]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((char) => (
              <CharacterCard key={char.id} character={char} onTalk={onJumpToDemo} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
