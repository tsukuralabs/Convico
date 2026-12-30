import { useState } from 'react';
import { ArrowRight, Play, Sparkles, Wand2 } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';

interface StudioExample {
  id: string;
  prompt: string;
  title: string;
  genre: string;
  language: string;
  image: string;
}

const STUDIO_EXAMPLES: StudioExample[] = [
  {
    id: 'scifi',
    prompt: 'A midnight metro that stops in 2049',
    title: 'Signal From Sector Four',
    genre: 'Sci-Fi',
    language: 'English',
    image: '/images/story-station-zero.jpg',
  },
  {
    id: 'romance',
    prompt: 'Baarish mein ek adhoora khat',
    title: 'Letters Left at Platform 3',
    genre: 'Romance',
    language: 'Hinglish',
    image: '/images/story-monsoon-letters.jpg',
  },
  {
    id: 'fantasy',
    prompt: 'A boy who wakes the last dragon',
    title: 'Aakhri Dragon Ka Waris',
    genre: 'Fantasy',
    language: 'Hinglish',
    image: '/images/story-dragon.jpg',
  },
];

/**
 * Band — Vico AI Studio:
 * Minimal-copy visual flow showing exactly what Vico Studio does at a glance:
 * One-line Idea → Vico AI Spark → Playable Story World poster.
 */
export default function VicoStudioSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STUDIO_EXAMPLES[activeIdx] ?? STUDIO_EXAMPLES[0];

  return (
    <section
      id="vico-studio"
      className="relative overflow-hidden bg-[#09080C] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle violet ambient glow dissolving cleanly into #09080C */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-1/2 h-[380px] w-[460px] -translate-y-1/2 rounded-full bg-[#B892F2]/[0.1] blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left: Crisp, minimal copy */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="eyebrow inline-flex items-center gap-1.5">
              <Wand2 className="h-3.5 w-3.5 text-[#C3A2F7]" />
              Vico AI Studio
            </span>
            <span aria-hidden="true" className="h-px w-16 bg-white/12" />
          </div>

          <h2 className="font-display mt-5 text-[46px] font-medium leading-[1.0] tracking-[-0.02em] text-white sm:text-[58px]">
            Type an Idea.
            <br />
            Play Your <span className="lavender-accent italic font-normal">Story</span>
          </h2>

          <p className="mt-4 max-w-[340px] text-[15px] leading-[1.6] text-white/65">
            Anyone can turn a single line into a playable world in English or Hinglish.
          </p>

          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
          >
            Create on App
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Right: Instant visual demo — Prompt → Vico → Generated Story World */}
        <div className="lg:col-span-7">
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-5 lg:justify-end">
            {/* Step 1: Selectable one-line prompt pills (minimal text) */}
            <div className="flex w-full max-w-[290px] flex-col gap-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/40">
                1 · Your idea
              </p>
              {STUDIO_EXAMPLES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                      active
                        ? 'border-[#B892F2]/65 bg-[#B892F2]/[0.12] text-white shadow-[0_12px_32px_-12px_rgba(184,146,242,0.35)]'
                        : 'border-white/[0.08] bg-white/[0.02] text-white/50 hover:border-white/25 hover:text-white/85'
                    }`}
                  >
                    <p className="text-[13px] font-medium leading-snug">
                      “{item.prompt}”
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Connector: glowing Vico spark */}
            <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col">
              <span className="h-px w-6 bg-gradient-to-r from-white/10 to-[#B892F2]/70 sm:h-6 sm:w-px sm:bg-gradient-to-b" />
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B892F2]/50 bg-[#B892F2]/15 text-[#D4B8FF] shadow-[0_0_30px_rgba(184,146,242,0.35)]"
                title="Generated by Vico AI Studio"
              >
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="h-px w-6 bg-gradient-to-r from-[#B892F2]/70 to-white/10 sm:h-6 sm:w-px sm:bg-gradient-to-b" />
            </div>

            {/* Step 2: Borderless fading Story World poster output */}
            <div className="w-full max-w-[270px] shrink-0">
              <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C3A2F7]">
                2 · Playable story
              </p>

              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[3/4.2] w-full overflow-hidden rounded-[22px] bg-[#12101A] shadow-[0_28px_70px_-18px_rgba(184,146,242,0.32)] transition-transform duration-500 hover:scale-[1.03]"
              >
                {STUDIO_EXAMPLES.map((item, idx) => (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.title}
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      idx === activeIdx ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}

                {/* Subtle bottom obsidian dissolve */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(9,8,12,0.95) 0%, rgba(9,8,12,0.28) 48%, rgba(9,8,12,0.08) 100%)',
                  }}
                />

                {/* Top-right play icon */}
                <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/40 text-white backdrop-blur-md transition-transform group-hover:scale-110 group-hover:border-[#C3A2F7] group-hover:bg-[#B892F2] group-hover:text-[#09080C]">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>

                {/* Bottom minimal title & genre/language meta */}
                <div className="absolute inset-x-4 bottom-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#D4B8FF]">
                    {current.genre} · {current.language}
                  </p>
                  <h3 className="font-display mt-1 text-[22px] font-medium leading-snug text-white">
                    {current.title}
                  </h3>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
