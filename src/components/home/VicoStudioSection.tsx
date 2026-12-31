import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Play,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';
import ParallaxLayer from '../common/ParallaxLayer';
import WordReveal from '../common/WordReveal';

interface StudioExample {
  id: string;
  index: string;
  prompt: string;
  title: string;
  genre: string;
  language: string;
  image: string;
  openingLine: string;
  sceneMeta: string;
  tags: string[];
}

const STUDIO_EXAMPLES: StudioExample[] = [
  {
    id: 'scifi',
    index: '01',
    prompt: 'A midnight metro that stops in 2049',
    title: 'Signal From Sector Four',
    genre: 'Sci-Fi',
    language: 'English',
    image: '/images/story-station-zero.webp',
    openingLine:
      '“Platform doors hiss open to an empty city. On the tunnel wall, a flickering beacon calls your name.”',
    sceneMeta: 'Subterranean Line · Year 2049',
    tags: ['Adaptive AI', 'Choice-Driven'],
  },
  {
    id: 'romance',
    index: '02',
    prompt: 'Baarish mein ek adhoora khat',
    title: 'Letters Left at Platform 3',
    genre: 'Romance',
    language: 'Hinglish',
    image: '/images/story-monsoon-letters.webp',
    openingLine:
      '“Bheegte hue bench par ek lifafa rakha hai. Andar likha tha — ‘Agar kal train na pakdo, to milna.’”',
    sceneMeta: 'Monsoon Dusk · Platform 3',
    tags: ['Hinglish Voice', 'Story Memory'],
  },
  {
    id: 'fantasy',
    index: '03',
    prompt: 'A boy who wakes the last dragon',
    title: 'Aakhri Dragon Ka Waris',
    genre: 'Fantasy',
    language: 'Hinglish',
    image: '/images/story-dragon.webp',
    openingLine:
      '“Pahaadon ke neeche kuch saans le raha hai. Har dhadkan ke saath aasman mein bijli chamakti hai.”',
    sceneMeta: 'Storm Valley · Ancient Keep',
    tags: ['Epic World', 'Live Dialogue'],
  },
];

/**
 * Band 04 — Vico AI Studio:
 * Connected split showcase where headline, interactive one-line prompts,
 * Vico AI spark bridge, and a large layered story world preview form
 * one cohesive storytelling experience.
 */
export default function VicoStudioSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STUDIO_EXAMPLES[activeIdx] ?? STUDIO_EXAMPLES[0];
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="vico-studio"
      className="relative overflow-hidden bg-[#09080C] py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle top hairline transition matching adjacent sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
      />

      {/* Ambient layered lavender glow anchored behind the showcase center */}
      <ParallaxLayer
        offsetPx={-38}
        triggerRef={sectionRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center"
      >
        <div
          aria-hidden="true"
          className="h-[460px] w-[780px] rounded-full bg-[#B892F2]/[0.07] blur-[140px]"
        />
      </ParallaxLayer>

      {/* Main unified studio composition */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          {/* Left column: Headline + Integrated Interactive Prompt Stack + Primary CTA */}
          <ParallaxLayer
            offsetPx={-14}
            triggerRef={sectionRef}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="eyebrow inline-flex items-center gap-1.5 text-[#D4B8FF]/80">
                <Wand2 className="h-3.5 w-3.5 text-[#C3A2F7]" />
                <WordReveal as="span" text="Vico AI Studio" />
              </span>
              <span aria-hidden="true" className="h-px flex-1 max-w-[96px] bg-gradient-to-r from-[#B892F2]/40 to-transparent" />
            </div>

            <WordReveal
              as="h2"
              staggerMs={55}
              baseDelayMs={60}
              className="font-display mt-4 text-[44px] font-medium leading-[1.0] tracking-[-0.02em] text-white sm:text-[54px] xl:text-[58px]"
            >
              Type an Idea.
              <br />
              Play Your <span className="lavender-accent italic font-normal">Story</span>
            </WordReveal>

            <WordReveal
              as="p"
              staggerMs={16}
              baseDelayMs={180}
              text="Turn a single line into a living, playable story world in English or Hinglish."
              className="mt-3.5 max-w-[420px] text-[14.5px] leading-[1.6] text-white/65 sm:text-[15px]"
            />

            {/* Step 1: Integrated Prompt Selector directly beneath copy */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  1 · Pick an idea
                </p>
                <span className="text-[11px] text-[#C3A2F7]/80">
                  Interactive preview
                </span>
              </div>

              <div className="flex flex-col gap-2.5" role="tablist" aria-label="Story idea examples">
                {STUDIO_EXAMPLES.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIdx(idx)}
                      className={`group relative flex w-full cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 ${
                        active
                          ? 'border-[#B892F2]/60 bg-gradient-to-r from-[#B892F2]/[0.14] via-[#B892F2]/[0.07] to-[#111017]/90 text-white shadow-[0_14px_38px_-14px_rgba(184,146,242,0.42)]'
                          : 'border-white/[0.08] bg-[#111017]/70 text-white/55 hover:border-white/20 hover:bg-[#15131E] hover:text-white/90'
                      }`}
                    >
                      {/* Active left accent bar */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-2.5 left-0 w-[3px] rounded-full transition-all duration-300 ${
                          active
                            ? 'bg-gradient-to-b from-[#D4B8FF] via-[#B892F2] to-[#8B5FD6] opacity-100'
                            : 'opacity-0'
                        }`}
                      />

                      <span
                        className={`font-mono-label text-[11px] font-semibold tabular-nums transition-colors ${
                          active ? 'text-[#D4B8FF]' : 'text-white/30 group-hover:text-white/55'
                        }`}
                      >
                        {item.index}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-medium leading-snug sm:text-[14px]">
                          “{item.prompt}”
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] transition-colors ${
                            active ? 'text-[#C3A2F7]/85' : 'text-white/35 group-hover:text-white/55'
                          }`}
                        >
                          {item.genre} · {item.language}
                        </p>
                      </div>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          active
                            ? 'border-[#B892F2]/50 bg-[#B892F2]/20 text-[#D4B8FF] translate-x-0'
                            : 'border-white/[0.08] bg-white/[0.02] text-white/25 group-hover:border-white/20 group-hover:text-white/70'
                        }`}
                      >
                        {active ? (
                          <Sparkles className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
              >
                Create on App
                <ArrowRight className="h-4 w-4" />
              </a>
              <span className="text-xs text-white/45">
                Ready in seconds on Android
              </span>
            </div>
          </ParallaxLayer>

          {/* Center horizontal flow connector bridging Idea → Generated World */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-3 lg:col-span-1 lg:flex-col lg:gap-0"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B892F2]/40 to-[#B892F2]/75 lg:hidden" />
            <div className="relative flex items-center justify-center lg:w-full">
              {/* Horizontal beam on desktop */}
              <span className="hidden h-px w-full bg-gradient-to-r from-[#B892F2]/25 via-[#C3A2F7]/85 to-[#B892F2]/25 lg:block" />
              {/* Glowing Vico spark node */}
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B892F2]/55 bg-[#120E1D] text-[#D4B8FF] shadow-[0_0_32px_rgba(184,146,242,0.42)] lg:absolute">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
            </div>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B892F2]/40 to-[#B892F2]/75 lg:hidden" />
          </div>

          {/* Right column: Prominent Layered Playable Story Showcase */}
          <ParallaxLayer
            offsetPx={22}
            triggerRef={sectionRef}
            className="lg:col-span-6"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-0.5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C3A2F7]">
                2 · Playable story world
              </p>
              <div className="flex items-center gap-1.5">
                {STUDIO_EXAMPLES.map((item, idx) => (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    aria-label={`Preview ${item.title}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === activeIdx
                        ? 'w-5 bg-[#C3A2F7]'
                        : 'w-1.5 bg-white/25 hover:bg-white/55'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative">
              {/* Soft artwork-matched color halo behind the showcase card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 overflow-hidden rounded-[36px] opacity-40 blur-3xl transition-opacity duration-700"
              >
                {STUDIO_EXAMPLES.map((item, idx) => (
                  <img
                    key={`halo-${item.id}`}
                    src={item.image}
                    alt=""
                    className={`absolute inset-0 h-full w-full scale-110 object-cover transition-opacity duration-700 ${
                      idx === activeIdx ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>

              {/* Subtle offset deck layer for physical depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[1.4deg] rounded-[26px] border border-white/[0.06] bg-[#111017]/75 transition-transform duration-500 sm:translate-x-3.5 sm:translate-y-3.5"
              />

              {/* Primary foreground interactive showcase card */}
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block min-h-[440px] w-full overflow-hidden rounded-[26px] border border-white/[0.14] bg-[#111017] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9),0_0_50px_-20px_rgba(184,146,242,0.3)] transition-all duration-500 hover:border-[#B892F2]/45 sm:min-h-0 sm:aspect-[16/12] lg:aspect-[16/12.8]"
              >
                {/* Cross-fading full-bleed cover artwork */}
                {STUDIO_EXAMPLES.map((item, idx) => (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.title}
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                      idx === activeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}

                {/* Layered obsidian atmospheric gradients */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(9,8,12,0.96) 0%, rgba(9,8,12,0.72) 34%, rgba(9,8,12,0.16) 65%, rgba(9,8,12,0.45) 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 82% 18%, rgba(184,146,242,0.16) 0%, transparent 45%)',
                  }}
                />

                {/* Top chrome bar: Live badge + Play trigger */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-black/50 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C3A2F7]" />
                    <span>{current.genre}</span>
                    <span className="text-white/35">·</span>
                    <span className="text-[#D4B8FF]">{current.language}</span>
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-black/45 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#C3A2F7] group-hover:bg-[#B892F2] group-hover:text-[#09080C]">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                </div>

                {/* Bottom story world preview: Prompt echo + title + opening scene hook */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                  <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.06] px-3 py-1 text-[11px] text-white/75 backdrop-blur-md">
                    <Wand2 className="h-3 w-3 shrink-0 text-[#C3A2F7]" />
                    <span className="truncate">“{current.prompt}”</span>
                  </div>

                  <h3 className="font-display mt-3 text-[28px] font-medium leading-[1.06] tracking-[-0.015em] text-white sm:text-[34px] xl:text-[38px]">
                    {current.title}
                  </h3>

                  {/* Opening scene snippet giving immediate sense of playable depth */}
                  <div className="mt-3 rounded-2xl border border-white/[0.1] bg-black/45 p-3.5 backdrop-blur-md sm:p-4">
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                      <span className="text-[#D4B8FF]/85">Opening Scene</span>
                      <span className="truncate">{current.sceneMeta}</span>
                    </div>
                    <p className="font-display text-[17px] italic leading-[1.38] text-white/92 sm:text-[18.5px]">
                      {current.openingLine}
                    </p>
                  </div>

                  {/* Subtle capability footer */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {current.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 text-[10.5px] font-medium text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition-colors group-hover:text-[#D4B8FF]">
                      Play story
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
