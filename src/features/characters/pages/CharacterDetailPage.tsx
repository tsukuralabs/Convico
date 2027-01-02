import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageSquare } from 'lucide-react';
import { CHARACTERS, getCharacterBySlug } from '../data/charactersData';
import { getStoryById } from '../../stories/data/storiesData';
import GenreBadge from '../../stories/components/GenreBadge';
import StoryCard from '../../stories/components/StoryCard';
import CharacterCard from '../components/CharacterCard';
import NotFoundPage from '../../../pages/NotFoundPage';

interface CharacterDetailPageProps {
  onJumpToDemo: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

export default function CharacterDetailPage({
  onJumpToDemo,
  onOpenAppModal,
}: CharacterDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const character = slug ? getCharacterBySlug(slug) : undefined;

  if (!character) return <NotFoundPage />;

  const story = getStoryById(character.storyId);
  const otherCharacters = CHARACTERS.filter((c) => c.id !== character.id).slice(0, 4);

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-24 sm:pb-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Link
          to="/stories"
          className="link-hover inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-white/55"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Stories
        </Link>

        {/* Hero dossier */}
        <section className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait plate */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111017] shadow-2xl">
              <img
                src={character.portraitImage}
                alt={character.name}
                style={{ objectPosition: character.portraitPosition ?? '50% 40%' }}
                className={`h-full w-full object-cover ${
                  character.portraitMode === 'scene'
                    ? 'brightness-[0.66] contrast-[1.08]'
                    : 'brightness-[0.94]'
                }`}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    character.portraitMode === 'scene'
                      ? 'radial-gradient(circle at 50% 34%, rgba(9,8,12,0.16) 0%, rgba(9,8,12,0.72) 72%, rgba(9,8,12,0.96) 100%)'
                      : 'linear-gradient(to top, rgba(9,8,12,0.92) 0%, rgba(9,8,12,0.16) 55%)',
                }}
              />

              {character.portraitMode === 'scene' && (
                <div className="pointer-events-none absolute inset-x-0 top-1/4 flex flex-col items-center justify-center px-6 text-center">
                  <div
                    className="flex h-24 w-24 items-center justify-center rounded-full border bg-[#09080C]/60 font-display text-3xl text-white backdrop-blur-md"
                    style={{ borderColor: `${character.accentHex}99` }}
                  >
                    {character.initials}
                  </div>
                  <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
                    Atmospheric Voice Plate
                  </span>
                </div>
              )}

              <div className="absolute inset-x-6 bottom-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C3A2F7]">
                  {character.ageHint}
                </p>
                <p className="mt-1 text-sm text-white/85">
                  Appears in <span className="font-medium">{character.storyTitle}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bio & dialogue */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              {character.genres.map((g) => (
                <GenreBadge key={g} slug={g} interactive />
              ))}
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                Sample Character
              </span>
            </div>

            <h1 className="font-display mt-5 text-5xl font-medium leading-[1.03] tracking-[-0.015em] text-white sm:text-6xl">
              {character.name}
            </h1>
            <p className="mt-2 font-display text-2xl italic text-[#C3A2F7]">
              {character.role}
            </p>

            {/* Trait pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {character.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-white/[0.12] bg-[#111017] px-3 py-1 text-xs text-white/80"
                >
                  {trait}
                </span>
              ))}
            </div>

            {/* Opening dialogue card */}
            <div className="mt-8 rounded-2xl border border-white/[0.1] bg-[#111017] p-6 sm:p-7">
              <p className="eyebrow">First Message</p>
              <blockquote className="mt-3 font-display text-2xl italic leading-snug text-white">
                {character.introDialogue}
              </blockquote>
              <p className="mt-4 border-t border-white/[0.08] pt-4 font-display text-lg italic leading-snug text-white/60">
                {character.followUpLine}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {character.demoAvailable ? (
                <button
                  type="button"
                  onClick={() => onJumpToDemo(character.storyId)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
                >
                  <MessageSquare className="h-4 w-4" />
                  Talk to {character.name}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onOpenAppModal(
                      `Direct conversations with ${character.name} continue inside the Convico mobile app.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
                >
                  Meet in Convico App
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              {story && (
                <Link
                  to={`/stories/${story.slug}`}
                  className="glass-outline-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium text-white"
                >
                  Explore {story.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            {/* Character dossier details */}
            <div className="mt-10 grid gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[11px]">Background</p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {character.background}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[11px]">Role in the Story</p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {character.relationshipToNarrative}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[11px]">Personality</p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {character.personality}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[11px]">Voice &amp; Tone</p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {character.voiceNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Associated Story */}
        {story && (
          <section className="mt-14 border-t border-white/[0.08] pt-10">
            <p className="eyebrow">From the Story</p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.015em] text-white">
              Where {character.name} belongs
            </h2>
            <div className="mt-7 w-full max-w-[240px] [&>article]:w-full">
              <StoryCard story={story} poster onPlayPreview={onJumpToDemo} />
            </div>
          </section>
        )}

        {/* More Characters */}
        <section className="mt-14 border-t border-white/[0.08] pt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-medium tracking-[-0.015em] text-white">
              More characters to meet
            </h2>
            <Link
              to="/stories"
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#C3A2F7] hover:underline"
            >
              Browse Stories →
            </Link>
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherCharacters.map((other) => (
              <CharacterCard key={other.id} character={other} onTalk={onJumpToDemo} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
