import { ArrowRight } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';

interface AppConversionSectionProps {
  onOpenAppModal?: (contextNote?: string) => void;
}

/**
 * Band 05 — Continue Your Story with Convico:
 * Full-bleed borderless atmospheric band fading seamlessly into #09080C
 * above (The Experience) and below (Footer) — zero boxy container or outline.
 */
export default function AppConversionSection(_props: AppConversionSectionProps) {
  return (
    <section
      id="future-of-convico"
      className="relative overflow-hidden bg-[#09080C] py-20 sm:py-24 lg:py-28"
    >
      {/* Full-bleed eclipse moon horizon artwork */}
      <img
        src="/images/cta-eclipse-horizon.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[24%_58%] opacity-75"
      />

      {/* Seamless vertical fades syncing straight into #09080C above & below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #09080C 0%, rgba(9,8,12,0.32) 28%, rgba(9,8,12,0.36) 72%, #09080C 100%)',
        }}
      />

      {/* Soft horizontal obsidian scrim for crisp headline legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #09080C 0%, rgba(9,8,12,0.45) 26%, rgba(16,12,26,0.62) 55%, #09080C 100%)',
        }}
      />

      {/* Content aligned to the exact same max-w-[1360px] grid as every section above & Footer below */}
      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
        <div className="max-w-xl">
          <p className="eyebrow text-[10px] text-white/60">Your Next Chapter Awaits</p>
          <h2 className="font-display mt-3 text-[36px] font-medium leading-[1.04] tracking-[-0.015em] text-white sm:text-[46px]">
            Continue Your Story with <span className="lavender-accent italic font-normal">Convico</span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-white/65">
            Download the app and step into a world of endless possibilities.
          </p>
        </div>

        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
        >
          Download App
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
