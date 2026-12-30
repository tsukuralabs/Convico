import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageSquare } from 'lucide-react';
import { CHARACTERS, getCharacterBySlug } from '../data/characters';
import { getStoryById } from '../data/stories';
import GenreBadge from '../components/common/GenreBadge';
import StoryCard from '../components/common/StoryCard';
import CharacterCard from '../components/common/CharacterCard';
import NotFoundPage from './NotFoundPage';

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
    <main className="min-h-screen bg-[#070709] pb-24 pt-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <Link
          to="/characters"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8E8E98] transition-colors hover:text-[#F5F5F7]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Characters
        </Link>

        {/* Hero dossier */}
        <section className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait plate */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#F5F5F7]/14 bg-[#0F0F14] shadow-2xl">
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
                      ? 'radial-gradient(circle at 50% 34%, rgba(9,11,16,0.16) 0%, rgba(9,11,16,0.72) 72%, rgba(9,11,16,0.96) 100%)'
                      : 'linear-gradient(to top, rgba(9,11,16,0.92) 0%, rgba(9,11,16,0.16) 55%)',
                }}
              />

              {character.portraitMode === 'scene' && (
                <div className="pointer-events-none absolute inset-x-0 top-1/4 flex flex-col items-center justify-center px-6 text-center">
                  <div
                    className="flex h-24 w-24 items-center justify-center rounded-full border bg-[#070709]/55 font-display text-3xl text-[#F5F5F7] backdrop-blur-md"
                    style={{ borderColor: `${character.accentHex}99` }}
                  >
                    {character.initials}
                  </div>
                  <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F5F7]/75">
                    Atmospheric Voice Plate
                  </span>
                </div>
              )}

              <div className="absolute inset-x-6 bottom-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0B26A]">
                  {character.ageHint}
                </p>
                <p className="mt-1 text-sm text-[#F5F5F7]/85">
                  Appears in <span className="font-medium">{character.storyTitle}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bio & dialogue */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              {character.genres.map((g) => (
                <GenreBadge key={g} slug={g} interactive />
              ))}
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E8E98]">
                Sample Character
              </span>
            </div>

            <h1 className="font-display mt-5 text-5xl font-normal leading-[1.03] text-[#F5F5F7] sm:text-6xl">
              {character.name}
            </h1>
            <p className="mt-2 font-display text-2xl italic text-[#F0B26A]">
              {character.role}
            </p>

            {/* Trait pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {character.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-[#F5F5F7]/14 bg-[#0F0F14] px-3 py-1 text-xs text-[#F5F5F7]/85"
                >
                  {trait}
                </span>
              ))}
            </div>

            {/* Opening dialogue card */}
            <div className="mt-8 rounded-2xl border border-[#F5F5F7]/12 bg-[#0F0F14] p-6 sm:p-7">
              <p className="eyebrow text-[#F0B26A]">First Message</p>
              <blockquote className="mt-3 font-display text-2xl italic leading-snug text-[#F5F5F7]">
                {character.introDialogue}
              </blockquote>
              <p className="mt-4 border-t border-[#F5F5F7]/10 pt-4 font-display text-lg italic leading-snug text-[#8E8E98]">
                {character.followUpLine}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {character.demoAvailable ? (
                <button
                  type="button"
                  onClick={() => onJumpToDemo(character.storyId)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#F5C387]"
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#F5C387]"
                >
                  Meet in Convico App
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              {story && (
                <Link
                  to={`/stories/${story.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F5F7]/20 px-5 py-3 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#F0B26A] hover:text-[#F0B26A]"
                >
                  Explore {story.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

            {/* Character dossier details */}
            <div className="mt-10 grid gap-8 border-t border-[#F5F5F7]/12 pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[10px]">Background</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">
                  {character.background}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[10px]">Role in the Story</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">
                  {character.relationshipToNarrative}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[10px]">Personality</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F5F7]/85">
                  {character.personality}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[10px]">Voice &amp; Tone</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F5F7]/85">
                  {character.voiceNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Associated Story */}
        {story && (
          <section className="mt-20 border-t border-[#F5F5F7]/12 pt-12">
            <p className="eyebrow text-[#F0B26A]">From the Story</p>
            <h2 className="font-display mt-2 text-3xl font-normal text-[#F5F5F7]">
              Where {character.name} belongs
            </h2>
            <div className="mt-8 max-w-md">
              <StoryCard story={story} compact />
            </div>
          </section>
        )}

        {/* More Characters */}
        <section className="mt-20 border-t border-[#F5F5F7]/12 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-normal text-[#F5F5F7]">
              More characters to meet
            </h2>
            <Link
              to="/characters"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0B26A] hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherCharacters.map((other) => (
              <CharacterCard key={other.id} character={other} onTalk={onJumpToDemo} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
