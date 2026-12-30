import { ArrowRight, Smartphone } from 'lucide-react';
import { APP_CONFIG } from '../../config/appLinks';
import { useDemoProgress } from '../../hooks/useDemoProgress';
import { getHeroFeaturedStory, getStoryById, STORIES } from '../../data/stories';

interface AppConversionSectionProps {
  onOpenAppModal: (contextNote?: string) => void;
}

/**
 * Section 06 — Continue in Convico.
 * Full-bleed borderless cinematic band fading straight into the obsidian
 * canvas and frosted-glass footer — zero outer rounded box.
 */
export default function AppConversionSection({
  onOpenAppModal,
}: AppConversionSectionProps) {
  const { savedSession } = useDemoProgress();
  const activeStory =
    (savedSession ? getStoryById(savedSession.storyId) : undefined) ??
    getHeroFeaturedStory();

  const companionStories = STORIES.filter(
    (s) => s.id !== activeStory.id && s.isFeatured
  ).slice(0, 2);
  const leftCard = companionStories[0] ?? activeStory;
  const rightCard = companionStories[1] ?? activeStory;

  return (
    <section
      id="continue-app"
      className="relative overflow-hidden bg-[#070709] py-20 sm:py-24 lg:py-28"
    >
      {/* Full-bleed subtle artwork atmosphere fading seamlessly into #070709 */}
      <img
        src={activeStory.coverImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-22 blur-[3px]"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #070709 0%, rgba(7,7,9,0.58) 28%, rgba(7,7,9,0.62) 72%, #070709 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.68) 48%, rgba(7,7,9,0.38) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-7 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left: Crisp unboxed copy + store pills */}
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F0B26A]">
            <Smartphone className="h-3.5 w-3.5" />
            Continue in Convico
          </p>

          <h2 className="font-display mt-3.5 text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
            Every story, right in your pocket
          </h2>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
            {savedSession
              ? `Pick up “${savedSession.storyTitle}” with ${savedSession.characterName} and explore full episodes on mobile.`
              : 'Pick up conversations wherever you left off, meet new characters, and discover full-length interactive worlds on mobile.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenAppModal(
                  'Google Play download link placeholder — configured in src/config/appLinks.ts.'
                )
              }
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#070709] shadow-lg transition-all hover:bg-white/90"
            >
              <span>{APP_CONFIG.stores.android.storeName}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenAppModal(
                  'Apple App Store download link placeholder — configured in src/config/appLinks.ts.'
                )
              }
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/[0.12]"
            >
              <span>{APP_CONFIG.stores.ios.storeName}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <p className="mt-4 text-xs text-white/45">
            Configurable placeholder store links for this prototype.
          </p>
        </div>

        {/* Right: Fanned floating trio of story posters */}
        <div className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-center justify-center sm:h-[380px] lg:col-span-6 lg:mr-0">
          {/* Left angled poster */}
          <div className="absolute left-2 w-[160px] -rotate-8 overflow-hidden rounded-2xl bg-[#121217] opacity-75 shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-1 ring-white/15 sm:left-4 sm:w-[190px]">
            <div className="aspect-[2/3]">
              <img
                src={leftCard.coverImage}
                alt={leftCard.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right angled poster */}
          <div className="absolute right-2 w-[160px] rotate-8 overflow-hidden rounded-2xl bg-[#121217] opacity-75 shadow-[0_24px_60px_rgba(0,0,0,0.65)] ring-1 ring-white/15 sm:right-4 sm:w-[190px]">
            <div className="aspect-[2/3]">
              <img
                src={rightCard.coverImage}
                alt={rightCard.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Center hero poster */}
          <div className="relative z-10 w-[195px] overflow-hidden rounded-[22px] bg-[#121217] shadow-[0_32px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/25 sm:w-[228px]">
            <div className="relative aspect-[2/3]">
              <img
                src={activeStory.coverImage}
                alt={activeStory.title}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.16) 50%)',
                }}
              />
              <div className="absolute inset-x-4 bottom-4">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F0B26A]">
                  {savedSession ? 'Continue reading' : 'Featured in app'}
                </span>
                <p className="font-display mt-1 text-base font-bold leading-snug text-white">
                  {activeStory.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
