import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Play, Sparkles, Zap } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';

interface HeroSectionProps {
  onJumpToDemo: (storyId?: string) => void;
}

/**
 * Band 01 — Exact reference Hero section:
 * Full-bleed dark fantasy eclipse castle backdrop on the right fading into obsidian #09080C,
 * left-aligned bold display headline with lavender accent word, 3 inline feature tags,
 * solid white Get the App pill + circular play button, and vertical left-edge Scroll indicator.
 */
export default function HeroSection(_props: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[700px] items-center overflow-hidden bg-[#09080C] pt-18 sm:min-h-[760px] lg:min-h-[800px]"
    >
      {/* Full-bleed bespoke eclipse castle artwork */}
      <img
        src="/images/hero-eclipse-castle.jpg"
        alt="Hooded traveler overlooking a floating fantasy castle backlit by a glowing solar eclipse"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_42%] sm:object-[68%_40%]"
      />

      {/* Seamless obsidian vignette fades left, top, and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #09080C 0%, rgba(9,8,12,0.92) 32%, rgba(9,8,12,0.45) 56%, rgba(9,8,12,0.08) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, #09080C 0%, rgba(9,8,12,0.42) 18%, rgba(9,8,12,0) 42%, rgba(9,8,12,0.5) 100%)',
        }}
      />

      {/* Vertical left-edge Scroll indicator matching reference */}
      <a
        href="#the-gap"
        aria-label="Scroll to Discover section"
        className="absolute bottom-8 left-4 z-20 hidden flex-col items-center gap-2.5 text-[10px] font-medium tracking-[0.22em] text-white/50 transition-colors hover:text-white lg:flex xl:left-7"
      >
        <span className="-rotate-90 origin-center mb-3">Scroll</span>
        <span className="h-9 w-px bg-gradient-to-b from-white/10 to-white/55" />
        <span className="h-2.5 w-2.5 rounded-full border border-white/55" />
      </a>

      {/* Foreground Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-20 pt-14 sm:px-8 lg:px-12">
        <div className="max-w-[560px]">
          <p className="eyebrow">Convico</p>

          <h1 className="font-display mt-5 text-[56px] font-medium leading-[0.98] tracking-[-0.02em] text-white sm:text-[72px] lg:text-[84px]">
            Step Inside
            <br />
            Every <span className="lavender-accent italic font-normal">Story</span>
          </h1>

          <p className="mt-6 max-w-[440px] text-[15px] leading-[1.6] text-white/75 sm:text-[16.5px]">
            Play serialized AI stories in Hinglish and English, shape every scene,
            and create your own worlds in Vico AI Studio.
          </p>

          {/* 3 inline feature tags matching reference */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[12.5px] font-medium text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#C3A2F7]" />
              Convico Originals
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-[#C3A2F7]" />
              Vico AI Studio
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-[#C3A2F7]" />
              Hinglish &amp; English
            </span>
          </div>

          {/* Primary White Pill + Outlined Circular Play Trigger */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.16)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
            >
              Get the App
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              to="/stories"
              className="group inline-flex cursor-pointer items-center gap-3 text-[13.5px] font-medium text-white/85 transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] backdrop-blur-sm transition-all group-hover:scale-105 group-hover:border-[#B892F2] group-hover:bg-[#B892F2]/15">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
              </span>
              Try a Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
