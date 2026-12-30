import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageSquare, Smartphone } from 'lucide-react';
import { getCharactersForStory } from '../data/characters';
import { STORIES } from '../data/stories';
import type { Story } from '../types/story';
import GenreBadge from '../components/common/GenreBadge';
import StoryCard from '../components/common/StoryCard';
import CharacterCard from '../components/common/CharacterCard';

interface StoryDetailPageProps {
  story: Story;
  onJumpToDemo: (storyId: string) => void;
  onOpenAppModal: (contextNote?: string) => void;
}

export default function StoryDetailPage({
  story,
  onJumpToDemo,
  onOpenAppModal,
}: StoryDetailPageProps) {
  const characters = getCharactersForStory(story.id);
  const relatedStories = STORIES.filter(
    (item) =>
      item.id !== story.id && item.genres.some((g) => story.genres.includes(g))
  ).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#070709] pb-24 pt-16">
      {/* Full-bleed story plate */}
      <section className="relative overflow-hidden border-b border-[#F5F5F7]/12 py-20 sm:py-28">
        <img
          src={story.coverImage}
          alt={story.title}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(9,11,16,0.98) 0%, rgba(9,11,16,0.62) 55%, rgba(9,11,16,0.48) 100%)',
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

          <div className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              {story.genres.map((g) => (
                <GenreBadge key={g} slug={g} interactive />
              ))}
              {story.languageHint && (
                <span className="rounded-full border border-[#F0B26A]/40 bg-[#F0B26A]/12 px-3 py-1 text-[11px] font-medium text-[#F0B26A]">
                  {story.languageHint}
                </span>
              )}
              {story.isSamplePrototype && (
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#8E8E98]">
                  Sample Concept
                </span>
              )}
            </div>

            <h1 className="font-display mt-5 text-5xl font-normal leading-[1.03] text-[#F5F5F7] sm:text-6xl">
              {story.title}
            </h1>
            {story.subtitle && (
              <p className="mt-2 font-display text-2xl italic text-[#8E8E98]">
                {story.subtitle}
              </p>
            )}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5F5F7]/85">
              {story.shortDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {story.demoAvailable ? (
                <button
                  type="button"
                  onClick={() => onJumpToDemo(story.id)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#F5C387]"
                >
                  <MessageSquare className="h-4 w-4" />
                  Try Interactive Preview
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onOpenAppModal(
                      `“${story.title}” is a sample story concept planned for the Convico mobile application.`
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F0B26A] px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#F5C387]"
                >
                  <Smartphone className="h-4 w-4" />
                  Continue in Convico App
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  onOpenAppModal(
                    `Save “${story.title}” to continue inside the Convico mobile app (placeholder link).`
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F5F5F7]/25 bg-[#0F0F14]/70 px-5 py-3 text-sm font-medium text-[#F5F5F7] backdrop-blur-sm transition-colors hover:border-[#F0B26A] hover:text-[#F0B26A]"
              >
                Get the App
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Story dossier */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <blockquote className="rounded-2xl border border-[#F0B26A]/25 bg-[#0F0F14] p-7 font-display text-2xl italic leading-snug text-[#F5F5F7] sm:text-3xl">
              {story.openingHook}
            </blockquote>

            <div>
              <p className="eyebrow text-[#F0B26A]">Premise</p>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-[#F5F5F7]/85">
                {story.premise}
              </p>
            </div>

            <div className="border-t border-[#F5F5F7]/12 pt-8">
              <p className="eyebrow">Opening Scene</p>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#8E8E98]">
                {story.sceneContext}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-[#F5F5F7]/12 bg-[#0F0F14] p-6">
              <p className="eyebrow text-[#F0B26A]">Story Notes</p>
              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="eyebrow text-[10px]">Setting</dt>
                  <dd className="mt-1.5 text-[#F5F5F7]">{story.setting}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px]">Tone</dt>
                  <dd className="mt-1.5 text-[#F5F5F7]">{story.tone}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px]">Atmosphere</dt>
                  <dd className="mt-1.5 text-[#8E8E98]">{story.atmosphereNote}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[10px]">Availability</dt>
                  <dd className="mt-1.5 text-[#8E8E98]">
                    {story.demoAvailable
                      ? 'Interactive 3-turn simulated preview available on web'
                      : 'Sample catalogue concept for the mobile app'}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Characters in this story */}
        {characters.length > 0 && (
          <div className="mt-20 border-t border-[#F5F5F7]/12 pt-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-[#F0B26A]">Cast</p>
                <h2 className="font-display mt-2 text-3xl font-normal text-[#F5F5F7]">
                  Characters in this story
                </h2>
              </div>
              <Link
                to="/characters"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F0B26A] hover:underline"
              >
                All Characters →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {characters.map((char) => (
                <CharacterCard key={char.id} character={char} onTalk={onJumpToDemo} />
              ))}
            </div>
          </div>
        )}

        {/* Related stories */}
        {relatedStories.length > 0 && (
          <div className="mt-20 border-t border-[#F5F5F7]/12 pt-12">
            <h2 className="font-display text-3xl font-normal text-[#F5F5F7]">
              More worlds like this
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedStories.map((rel) => (
                <StoryCard key={rel.id} story={rel} compact />
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
