import { BookOpen, Coins, Globe, Layers } from 'lucide-react';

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
  return (
    <section
      id="core-features"
      className="relative flex min-h-[420px] items-center overflow-hidden bg-[#09080C] py-20 sm:min-h-[470px] sm:py-24"
    >
      {/* Bespoke dark journal render on right */}
      <img
        src="/images/experience-journal.jpg"
        alt="Ornate black leather interactive Story Journal with embossed crescent emblem on a candlelit wooden desk"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_50%] sm:object-[68%_50%]"
      />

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

      {/* Subtle sweeping curved hairline accent matching reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <path
          d="M0 320 C 460 320, 620 40, 1440 30"
          stroke="url(#expCurve)"
          strokeWidth="1"
        />
        <defs>
          <linearGradient id="expCurve" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="45%" stopColor="rgba(184,146,242,0.6)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="eyebrow">The Experience</p>

          <h2 className="font-display mt-4 text-[42px] font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-[54px]">
            Built for
            <br />
            Interactive <span className="lavender-accent italic font-normal">Storytelling</span>
          </h2>

          <p className="mt-4 max-w-[420px] text-[14.5px] leading-[1.65] text-white/65">
            Every feature is crafted to make every scene feel cinematic, responsive,
            and uniquely yours.
          </p>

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
