import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GENRES } from '../data/genresData';
import { getStoriesByGenre } from '../data/storiesData';
import type { Genre } from '../types/story.types';
import StoryCard from '../components/StoryCard';
import WordReveal from '../../../components/motion/WordReveal';

interface GenreStoriesPageProps {
  genre: Genre;
}

export default function GenreStoriesPage({ genre }: GenreStoriesPageProps) {
  const stories = getStoriesByGenre(genre.slug);
  const otherGenres = GENRES.filter((g) => g.slug !== genre.slug);

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-18 sm:pb-20">
      <section className="relative overflow-hidden border-b border-white/[0.08] py-14 sm:py-18">
        <img
          src={genre.featuredImage}
          alt={genre.name}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-38"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #09080C 0%, rgba(9,8,12,0.68) 60%, rgba(9,8,12,0.58) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Link
            to="/stories"
            className="link-hover inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/55"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Stories
          </Link>

          <div className="mt-8 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: genre.accentHex }}
            />
            <span className="eyebrow">Genre Collection</span>
          </div>

          <WordReveal
            as="h1"
            immediate
            resetKey={genre.slug}
            text={genre.name}
            staggerMs={55}
            className="font-display mt-3 text-5xl font-medium tracking-[-0.015em] text-white sm:text-6xl"
          />
          <p className="mt-3 max-w-2xl font-display text-2xl italic text-white/90">
            “{genre.experiencePrompt}”
          </p>
          <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-white/65">
            {genre.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {genre.moodKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full border border-white/[0.12] bg-[#111017]/80 px-3 py-1 text-xs text-white/80 backdrop-blur-sm"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-4">
          <h2 className="font-display text-3xl font-medium tracking-[-0.015em] text-white">
            {genre.name} stories
          </h2>
          <span className="text-xs text-white/55">
            {stories.length} {stories.length === 1 ? 'sample story' : 'sample stories'}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
          {stories.map((story) => (
            <div key={story.id} className="w-full [&>article]:w-full">
              <StoryCard story={story} poster />
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/[0.08] pt-8">
          <p className="eyebrow">Explore Other Genres</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherGenres.map((other) => (
              <Link
                key={other.slug}
                to={`/stories/${other.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111017] px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-[#B892F2]/60 hover:text-[#C3A2F7]"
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
