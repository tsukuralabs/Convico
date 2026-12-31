import { useRef } from 'react';
import { BookOpen, Coins, Globe, Layers } from 'lucide-react';
import { useParallax } from '../../hooks/useParallax';
import WordReveal from '../common/WordReveal';

interface BecomePartSectionProps {
  onJumpToDemo: () => void;
}

const EXPERIENCE_PILLS = [
  { icon: Layers, label: 'Curated Story Genres' },
  { icon: Globe, label: 'English & Hinglish' },
  { icon: Coins, label: 'Moments at Your Pace' },
  { icon: BookOpen, label: 'Story Journal Memory' },
];

/**
 * Band 04 — Exact reference "The Experience / Built for Interactive Storytelling" section:
 * Full-bleed atmospheric embossed leather journal on dark wood fading into #09080C on the left,
 * graceful subtle divider curve, and 4 compact horizontal feature pills.
 */
export default function BecomePartSection(_props: BecomePartSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useParallax(bgRef, {
    yPercent: 9,
    scale: 1.16,
    triggerRef: sectionRef,
    scrub: 0.7,
  });

  return (
    <section
      ref={sectionRef}
      id="core-features"
      className="relative flex min-h-[380px] items-center overflow-hidden bg-[#09080C] py-14 sm:min-h-[420px] sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
      />
      {/* Bespoke dark journal render on right with parallax depth */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src="/images/experience-journal.webp"
          alt="Ornate black leather interactive Story Journal with embossed crescent emblem on a candlelit wooden desk"
          className="h-full w-full object-cover object-[76%_50%] sm:object-[68%_50%]"
        />
      </div>

      {/* Obsidian gradient fade so left copy stays razor-sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #09080C 0%, rgba(9,8,12,0.94) 38%, rgba(9,8,12,0.52) 60%, rgba(9,8,12,0.18) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, #09080C 0%, rgba(9,8,12,0) 24%, rgba(9,8,12,0) 76%, #09080C 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <WordReveal as="p" text="The Experience" className="eyebrow" />

          <WordReveal
            as="h2"
            staggerMs={55}
            baseDelayMs={80}
            className="font-display mt-4 text-[42px] font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-[54px]"
          >
            Built for
            <br />
            Interactive <span className="lavender-accent italic font-normal">Storytelling</span>
          </WordReveal>

          <WordReveal
            as="p"
            staggerMs={18}
            baseDelayMs={200}
            text="Every feature is crafted to make every scene feel cinematic, responsive, and uniquely yours."
            className="mt-4 max-w-[420px] text-[14.5px] leading-[1.65] text-white/65"
          />

          {/* 4 horizontal minimalist icon pills matching reference */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            {EXPERIENCE_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <div
                  key={pill.label}
                  className="inline-flex items-center gap-2.5 text-[12.5px] font-medium text-white/75"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{pill.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
