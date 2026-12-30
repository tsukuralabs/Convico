import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GENRES } from '../data/genres';
import { getStoriesByGenre } from '../data/stories';
import type { Genre } from '../types/story';
import StoryCard from '../components/common/StoryCard';

interface GenreStoriesPageProps {
  genre: Genre;
}

export default function GenreStoriesPage({ genre }: GenreStoriesPageProps) {
  const stories = getStoriesByGenre(genre.slug);
  const otherGenres = GENRES.filter((g) => g.slug !== genre.slug);

  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-16">
      <section className="relative overflow-hidden border-b border-[#F5F5F7]/12 py-20 sm:py-24">
        <img
          src={genre.featuredImage}
          alt={genre.name}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(9,11,16,0.98) 0%, rgba(9,11,16,0.62) 60%, rgba(9,11,16,0.5) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8E8E98] transition-colors hover:text-[#F5F5F7]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Stories
          </Link>

          <div className="mt-10 flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: genre.accentHex }}
            />
            <span className="eyebrow text-[#F0B26A]">Genre Collection</span>
          </div>

          <h1 className="font-display mt-3 text-5xl font-normal text-[#F5F5F7] sm:text-6xl">
            {genre.name}
          </h1>
          <p className="mt-4 max-w-2xl font-display text-2xl italic text-[#F5F5F7]/90">
            “{genre.experiencePrompt}”
          </p>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#8E8E98]">
            {genre.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {genre.moodKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full border border-[#F5F5F7]/16 bg-[#0F0F14]/75 px-3 py-1 text-xs text-[#F5F5F7]/85 backdrop-blur-sm"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="flex items-baseline justify-between border-b border-[#F5F5F7]/12 pb-5">
          <h2 className="font-display text-3xl font-normal text-[#F5F5F7]">
            {genre.name} stories
          </h2>
          <span className="text-xs text-[#8E8E98]">
            {stories.length} {stories.length === 1 ? 'sample story' : 'sample stories'}
          </span>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} showHook />
          ))}
        </div>

        <div className="mt-20 border-t border-[#F5F5F7]/12 pt-10">
          <p className="eyebrow">Explore Other Genres</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {otherGenres.map((other) => (
              <Link
                key={other.slug}
                to={`/stories/${other.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F5F5F7]/14 bg-[#0F0F14] px-4 py-2 text-xs font-medium text-[#F5F5F7]/85 transition-colors hover:border-[#F0B26A] hover:text-[#F0B26A]"
              >
                {other.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
