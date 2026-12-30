import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { GENRES } from '../data/genres';
import type { GenreSlug } from '../types/story';
import SectionHeader from '../components/common/SectionHeader';
import CharacterCard from '../components/common/CharacterCard';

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
    <main className="min-h-screen bg-[#070709] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#F5F5F7]/12 pb-8 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Characters"
            title="People inside the stories"
            description="Every character carries a distinct voice, secret, and reason to message you first. Sample character roster."
          />
          <p className="text-xs text-[#8E8E98]">
            {filtered.length} / {CHARACTERS.length} characters
          </p>
        </div>

        {/* Search & filters */}
        <div className="border-b border-[#F5F5F7]/12 py-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="glass-search flex h-9 w-full max-w-[260px] items-center gap-2 rounded-full px-3.5">
              <Search className="h-3.5 w-3.5 shrink-0 text-white/60" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search characters…"
                aria-label="Search characters"
                className="w-full min-w-0 bg-transparent text-xs text-white placeholder-white/50 focus:outline-none"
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

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#9A9AA6]">
              <input
                type="checkbox"
                checked={onlyPreview}
                onChange={(e) => setOnlyPreview(e.target.checked)}
                className="h-4 w-4 accent-white"
              />
              Interactive chat preview available
            </label>
          </div>

          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedGenre('all')}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedGenre === 'all'
                  ? 'bg-[#F0B26A] text-[#070709]'
                  : 'bg-[#0F0F14] text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              All Genres
            </button>
            {GENRES.map((g) => (
              <button
                key={g.slug}
                type="button"
                onClick={() => setSelectedGenre(g.slug)}
                className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedGenre === g.slug
                    ? 'bg-[#F0B26A] text-[#070709]'
                    : 'bg-[#0F0F14] text-[#8E8E98] hover:text-[#F5F5F7]'
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-[#F5F5F7]">No matching characters</p>
            <p className="mt-2 text-sm text-[#8E8E98]">
              Clear your search or try a different genre.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedGenre('all');
                setOnlyPreview(false);
              }}
              className="mt-6 cursor-pointer rounded-full bg-[#F0B26A] px-5 py-2.5 text-xs font-semibold text-[#070709]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((char) => (
              <CharacterCard key={char.id} character={char} onTalk={onJumpToDemo} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
