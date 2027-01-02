import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageSquare, Smartphone } from 'lucide-react';
import { getCharactersForStory } from '../../characters/data/charactersData';
import { STORIES } from '../data/storiesData';
import type { Story } from '../types/story.types';
import { useParallax } from '../../../hooks/useParallax';
import GenreBadge from '../components/GenreBadge';
import StoryCard from '../components/StoryCard';
import CharacterCard from '../../characters/components/CharacterCard';
import PreloadImage from '../../../components/common/PreloadImage';
import WordReveal from '../../../components/motion/WordReveal';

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
  const heroRef = useRef<HTMLElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement | null>(null);

  useParallax(heroBgRef, {
    yPercent: 9,
    scale: 1.15,
    triggerRef: heroRef,
    start: 'top top',
    end: 'bottom top',
    scrub: 0.7,
  });

  const characters = getCharactersForStory(story.id);
  const relatedStories = STORIES.filter(
    (item) =>
      item.id !== story.id && item.genres.some((g) => story.genres.includes(g))
  ).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#09080C] pb-16 pt-18 sm:pb-20">
      {/* Full-bleed story plate */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/[0.08] py-14 sm:py-20"
      >
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={story.coverImage}
            alt=""
            className="h-full w-full scale-110 object-cover opacity-35 blur-2xl"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(9,8,12,0.95) 0%, rgba(9,8,12,0.78) 55%, rgba(9,8,12,0.45) 100%), linear-gradient(to top, #09080C 0%, rgba(9,8,12,0.35) 55%, rgba(9,8,12,0.45) 100%)',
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

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-last max-w-3xl lg:order-first lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              {story.genres.map((g) => (
                <GenreBadge key={g} slug={g} interactive />
              ))}
              {story.languageHint && (
                <span className="rounded-full border border-[#B892F2]/35 bg-[#B892F2]/12 px-3 py-1 text-[11px] font-medium text-[#D4B8FF]">
                  {story.languageHint}
                </span>
              )}
              {story.isSamplePrototype && (
                <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                  Sample Concept
                </span>
              )}
            </div>

            <WordReveal
              as="h1"
              immediate
              resetKey={story.id}
              text={story.title}
              staggerMs={52}
              baseDelayMs={80}
              className="font-display mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-5xl lg:text-6xl"
            />
            {story.subtitle && (
              <WordReveal
                as="p"
                immediate
                resetKey={`sub-${story.id}`}
                text={story.subtitle}
                staggerMs={32}
                baseDelayMs={180}
                className="mt-2 font-display text-2xl italic text-white/60"
              />
            )}
            <WordReveal
              as="p"
              immediate
              resetKey={`desc-${story.id}`}
              text={story.shortDescription}
              staggerMs={16}
              baseDelayMs={260}
              className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/80"
            />

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {story.demoAvailable ? (
                <button
                  type="button"
                  onClick={() => onJumpToDemo(story.id)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
                >
                  <Smartphone className="h-4 w-4" />
                  Continue in Convico App
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  onOpenAppModal(
                    `Save “${story.title}” to continue inside the Convico Android app on Google Play.`
                  )
                }
                className="glass-outline-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium text-white"
              >
                Get the App
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            </div>

            <div className="order-first flex justify-center lg:order-last lg:col-span-4 lg:justify-end">
              <div className="relative aspect-[3/4] w-full max-w-[200px] overflow-hidden rounded-2xl border border-white/15 bg-[#0E0D14] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.88)] sm:max-w-[240px] lg:max-w-[290px]">
                <PreloadImage
                  src={story.coverImage}
                  alt={story.title}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story dossier */}
      <section className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-8 lg:col-span-8">
            <blockquote className="rounded-2xl border border-[#B892F2]/25 bg-[#111017] p-6 font-display text-2xl italic leading-snug text-white sm:p-7 sm:text-3xl">
              {story.openingHook}
            </blockquote>

            <div>
              <p className="eyebrow">Premise</p>
              <p className="mt-3 max-w-prose text-[15.5px] leading-relaxed text-white/80">
                {story.premise}
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-7">
              <p className="eyebrow">Opening Scene</p>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-white/60">
                {story.sceneContext}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.1] bg-[#111017] p-6">
              <p className="eyebrow">Story Notes</p>
              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="eyebrow text-[11px]">Setting</dt>
                  <dd className="mt-1.5 text-white/90">{story.setting}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[11px]">Tone</dt>
                  <dd className="mt-1.5 text-white/90">{story.tone}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[11px]">Atmosphere</dt>
                  <dd className="mt-1.5 text-white/60">{story.atmosphereNote}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[11px]">Availability</dt>
                  <dd className="mt-1.5 text-white/60">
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
          <div className="mt-14 border-t border-white/[0.08] pt-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Cast</p>
                <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.015em] text-white">
                  Characters in this story
                </h2>
              </div>
              <Link
                to="/stories"
                className="text-xs font-medium uppercase tracking-[0.14em] text-[#C3A2F7] hover:underline"
              >
                All Stories →
              </Link>
            </div>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {characters.map((char) => (
                <CharacterCard key={char.id} character={char} onTalk={onJumpToDemo} />
              ))}
            </div>
          </div>
        )}

        {/* Related stories */}
        {relatedStories.length > 0 && (
          <div className="mt-14 border-t border-white/[0.08] pt-10">
            <h2 className="font-display text-3xl font-medium tracking-[-0.015em] text-white">
              More worlds like this
            </h2>
            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
              {relatedStories.map((rel) => (
                <div key={rel.id} className="w-full [&>article]:w-full">
                  <StoryCard story={rel} poster onPlayPreview={onJumpToDemo} />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
