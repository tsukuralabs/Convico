import { useRef } from 'react';
import { ArrowRight, BookMarked, Layers, Lock, Sparkles } from 'lucide-react';
import { getStoryById } from '../../data/stories';
import ParallaxLayer from '../common/ParallaxLayer';
import WordReveal from '../common/WordReveal';

interface FeaturedStoriesSectionProps {
  onJumpToDemo: (storyId: string) => void;
}

const INNOVATION_FEATURES = [
  { icon: Layers, label: 'Interactive AI Story Worlds' },
  { icon: Sparkles, label: 'Persistent Story Memory' },
  { icon: BookMarked, label: 'Story Journal Continuity' },
  { icon: Lock, label: 'Vico AI Studio Creation' },
];

const SHOWCASE_CARDS = [
  {
    id: 'story-darwaza',
    image: '/images/innovation-portal.webp',
    fallbackImage: '/images/story-darwaza.webp',
    alt: 'Lone silhouette before a luminous doorway inside a misty stone hall',
    objectPosition: 'center center',
  },
  {
    id: 'story-tomorrow',
    image: '/images/innovation-portrait.webp',
    fallbackImage: '/images/story-tomorrow.webp',
    alt: 'Contemplative young woman bathed in warm amber dusk light',
    objectPosition: 'center 25%',
  },
  {
    id: 'story-dragon',
    image: '/images/innovation-spire.webp',
    fallbackImage: '/images/story-dragon.webp',
    alt: 'Towering gothic sci-fi spire beneath a glowing ringed moon',
    objectPosition: 'center center',
  },
];

/**
 * Band 03 — Meet Convico:
 * Seamless synced 3-panel diagonal triptych — no boxy card frames or heavy borders;
 * all three scenes sit aligned together on one shared slant and melt organically into #09080C.
 */
export default function FeaturedStoriesSection({
  onJumpToDemo,
}: FeaturedStoriesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="the-innovation"
      className="relative overflow-hidden bg-[#09080C] py-12 sm:py-16 lg:py-18"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
      />
      {/* Soft lavender ambient aura unifying the trio */}
      <ParallaxLayer
        offsetPx={-46}
        triggerRef={sectionRef}
        className="pointer-events-none absolute left-[18%] top-1/2 -translate-y-1/2"
      >
        <div
          aria-hidden="true"
          className="h-[340px] w-[520px] rounded-full bg-[#B892F2]/[0.065] blur-[110px]"
        />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left: Single synced borderless triptych (all 3 locked together seamlessly) */}
        <ParallaxLayer
          offsetPx={26}
          triggerRef={sectionRef}
          className="flex items-center justify-center lg:col-span-7 lg:justify-start"
        >
          <div className="relative w-full max-w-[680px]">
            {/* Shared diagonal skew container with seamless edge fade */}
            <div
              className="group/triptych flex aspect-[16/11] w-full items-stretch overflow-hidden"
              style={{
                transform: 'skewX(-8deg)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              }}
            >
              {SHOWCASE_CARDS.map((card, idx) => {
                const story = getStoryById(card.id);
                const panelShift = idx === 1 ? 8 : -7;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => onJumpToDemo(card.id)}
                    title={story ? `Preview ${story.title}` : 'Try story preview'}
                    className={`group relative flex-1 cursor-pointer overflow-hidden bg-[#09080C] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:flex-[1.28] focus:outline-none ${idx > 0 ? 'border-l border-[#09080C]/90' : ''
                      }`}
                  >
                    {/* Parallax wrapper preserves skewX(8deg) and hover scale */}
                    <ParallaxLayer
                      yPercent={panelShift}
                      scale={1.16}
                      triggerRef={sectionRef}
                      className="h-full w-full"
                    >
                      <img
                        src={card.image}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.dataset.fallbackApplied) return;
                          target.dataset.fallbackApplied = '1';
                          target.src = card.fallbackImage;
                        }}
                        alt={card.alt}
                        className="h-full w-[132%] max-w-none -translate-x-[12%] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        style={{
                          transform: 'skewX(8deg)',
                          objectPosition: card.objectPosition,
                        }}
                      />
                    </ParallaxLayer>

                    {/* Subtle dim on non-hovered siblings for focus */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#09080C]/15 transition-opacity duration-500 group-hover/triptych:opacity-50 group-hover:!opacity-0"
                    />

                    {/* Smooth top & bottom obsidian dissolve */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(9,8,12,0.55) 0%, rgba(9,8,12,0) 20%, rgba(9,8,12,0) 64%, rgba(9,8,12,0.96) 100%)',
                      }}
                    />

                    {story && (
                      <div
                        className="absolute inset-x-5 bottom-5 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ transform: 'skewX(8deg)' }}
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C3A2F7]">
                          Preview Story
                        </p>
                        <p className="font-display mt-0.5 line-clamp-2 text-[15px] font-medium leading-snug text-white sm:text-[17px]">
                          {story.title}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Extra soft top/bottom ambient vignette across the entire synced composition */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09080C] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#09080C] to-transparent"
            />
          </div>
        </ParallaxLayer>

        {/* Right: Meet Convico editorial copy + 4 icon rows + Explore Features pill */}
        <ParallaxLayer
          offsetPx={-18}
          triggerRef={sectionRef}
          className="lg:col-span-5"
        >
          <WordReveal as="p" text="The Innovation" className="eyebrow" />

          <WordReveal
            as="h2"
            staggerMs={65}
            baseDelayMs={80}
            className="font-display mt-4 text-[44px] font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-[54px]"
          >
            Meet <span className="lavender-accent italic font-normal">Convico</span>
          </WordReveal>

          <WordReveal
            as="p"
            staggerMs={18}
            baseDelayMs={180}
            text="An interactive AI storytelling platform where every choice, character, and scene responds to you."
            className="mt-4 max-w-[390px] text-[15px] leading-[1.6] text-white/65"
          />

          <ul className="mt-8 space-y-4">
            {INNOVATION_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-3.5 text-[14px] font-medium text-white/80"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <WordReveal
                    as="span"
                    mode="line"
                    baseDelayMs={240 + idx * 65}
                    text={item.label}
                  />
                </li>
              );
            })}
          </ul>

          <a
            href="#core-features"
            className="glass-outline-btn mt-9 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-medium text-white"
          >
            Explore Features
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </ParallaxLayer>
      </div>
    </section>
  );
}
