import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Castle, Heart, Orbit, ShieldAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ParallaxLayer from '../common/ParallaxLayer';
import WordReveal from '../common/WordReveal';

interface ShowcaseGenre {
  slug: string;
  label: string;
  image: string;
  icon: LucideIcon;
  objectPosition?: string;
}

const SHOWCASE_GENRES: ShowcaseGenre[] = [
  {
    slug: 'fantasy',
    label: 'Fantasy',
    image: '/images/hero-portal.webp',
    icon: Castle,
    objectPosition: 'center',
  },
  {
    slug: 'sci-fi',
    label: 'Sci-Fi',
    image: '/images/story-station-zero.webp',
    icon: Orbit,
    objectPosition: '75% center',
  },
  {
    slug: 'thriller',
    label: 'Thriller',
    image: '/images/genre-thriller.webp',
    icon: ShieldAlert,
    objectPosition: 'center',
  },
  {
    slug: 'romance',
    label: 'Romance',
    image: '/images/story-monsoon-letters.webp',
    icon: Heart,
    objectPosition: '78% center',
  },
];

/**
 * Band 02 — Discover / Endless Content, Zero Agency:
 * Borderless synced 4-panel diagonal genre strip matching the Meet Convico triptych —
 * zero boxy frames or rounded borders, melting organically into #09080C.
 */
export default function GenreWorldsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="the-gap"
      className="relative scroll-mt-18 overflow-hidden bg-[#09080C] py-12 sm:py-16 lg:py-18"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 58% at 72% 50%, rgba(184,146,242,0.11) 0%, rgba(184,146,242,0.03) 48%, transparent 74%)',
        }}
      />
      <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left copy block */}
        <ParallaxLayer
          offsetPx={-18}
          triggerRef={sectionRef}
          className="lg:col-span-4"
        >
          <div className="flex items-center gap-4">
            <WordReveal as="span" text="Discover" className="eyebrow" />
            <span aria-hidden="true" className="h-px flex-1 bg-white/12" />
          </div>

          <WordReveal
            as="h2"
            staggerMs={55}
            baseDelayMs={80}
            className="font-display mt-5 text-[40px] font-medium leading-[1.02] tracking-[-0.015em] text-white sm:text-[50px]"
          >
            Endless Content,
            <br />
            <span className="lavender-accent italic font-normal">Zero Agency</span>
          </WordReveal>

          <WordReveal
            as="p"
            staggerMs={18}
            baseDelayMs={200}
            text="Dive into a universe of stories across genres — from thrillers to romance, and beyond."
            className="mt-4 max-w-[300px] text-[14px] leading-[1.65] text-white/60"
          />

          <Link
            to="/stories"
            className="group mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-white/90 transition-colors hover:text-[#C3A2F7]"
          >
            Explore All Genres
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </ParallaxLayer>

        {/* Right: Single synced borderless 4-panel diagonal genre strip */}
        <ParallaxLayer
          offsetPx={24}
          triggerRef={sectionRef}
          className="relative lg:col-span-8"
        >
          <div
            className="group/strip flex aspect-[16/9] w-full items-stretch overflow-hidden sm:aspect-[16/8.2]"
            style={{
              transform: 'skewX(-8deg)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            }}
          >
            {SHOWCASE_GENRES.map((genre, idx) => {
              const Icon = genre.icon;
              const panelShift = idx % 2 === 0 ? -7 : 7;
              return (
                <Link
                  key={genre.slug}
                  to={`/stories/${genre.slug}`}
                  className={`group relative flex-1 overflow-hidden bg-[#09080C] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:flex-[1.35] focus:outline-none ${idx > 0 ? 'border-l border-[#09080C]/90' : ''
                    }`}
                >
                  {/* Parallax wrapper kept outside skewX(8deg) so image framing stays natural */}
                  <ParallaxLayer
                    yPercent={panelShift}
                    scale={1.16}
                    triggerRef={sectionRef}
                    className="h-full w-full"
                  >
                    <img
                      src={genre.image}
                      alt={genre.label}
                      className="h-full w-[136%] max-w-none -translate-x-[13%] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{
                        transform: 'skewX(8deg)',
                        objectPosition: genre.objectPosition ?? 'center',
                      }}
                    />
                  </ParallaxLayer>

                  {/* Subtle sibling dim on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#09080C]/15 transition-opacity duration-500 group-hover/strip:opacity-50 group-hover:!opacity-0"
                  />

                  {/* Seamless top & bottom dissolve */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to bottom, rgba(9,8,12,0.5) 0%, rgba(9,8,12,0) 22%, rgba(9,8,12,0.18) 60%, rgba(9,8,12,0.94) 100%)',
                    }}
                  />

                  {/* Counter-skewed clean genre icon & label */}
                  <div
                    className="absolute inset-x-4 bottom-5 flex items-center gap-2 text-white sm:inset-x-6 sm:bottom-6"
                    style={{ transform: 'skewX(8deg)' }}
                  >
                    <Icon className="h-4 w-4 shrink-0 stroke-[1.75] text-white/90 transition-colors group-hover:text-[#C3A2F7]" />
                    <span className="font-display truncate text-[17px] font-medium tracking-normal transition-colors group-hover:text-[#C3A2F7] sm:text-[19px]">
                      {genre.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Extra soft top/bottom ambient vignette across the entire strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#09080C] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#09080C] to-transparent"
          />
        </ParallaxLayer>
      </div>
    </section>
  );
}
