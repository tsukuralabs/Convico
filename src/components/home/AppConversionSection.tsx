import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Send, ShieldCheck, Smartphone } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';
import { useParallax } from '../../hooks/useParallax';
import ParallaxLayer from '../common/ParallaxLayer';
import WordReveal from '../common/WordReveal';

interface AppConversionSectionProps {
  onOpenAppModal?: (contextNote?: string) => void;
}

const CTA_HIGHLIGHTS = [
  { icon: Smartphone, label: 'Live on Android' },
  { icon: Globe, label: 'English & Hinglish' },
  { icon: ShieldCheck, label: 'Zero subscriptions' },
];

/**
 * Band 06 — Closing CTA ("Continue Your Story with Convico"):
 * Borderless, organic cinematic finale. Seamless masked story imagery and
 * volumetric lavender lighting dissolve into #09080C behind a floating
 * full-bleed phone scene mockup.
 */
export default function AppConversionSection(_props: AppConversionSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useParallax(bgRef, {
    yPercent: 10,
    scale: 1.16,
    triggerRef: sectionRef,
    scrub: 0.7,
  });

  return (
    <section
      ref={sectionRef}
      id="future-of-convico"
      className="relative overflow-hidden bg-[#09080C] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle top hairline fade matching adjacent sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
      />

      {/* Base full-bleed eclipse horizon artwork */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src="/images/cta-eclipse-horizon.webp"
          alt=""
          className="h-full w-full object-cover object-[28%_52%] opacity-60"
        />
      </div>

      {/* Organic feathered story artwork layer 1 — Fantasy sky (upper right, zero hard edges) */}
      <ParallaxLayer
        offsetPx={-34}
        triggerRef={sectionRef}
        className="pointer-events-none absolute right-[-6%] top-[-8%] h-[82%] w-[78%] sm:w-[62%] lg:w-[54%]"
      >
        <div
          aria-hidden="true"
          className="h-full w-full opacity-45"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 64% at 62% 46%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0) 78%)',
            maskImage:
              'radial-gradient(ellipse 68% 64% at 62% 46%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0) 78%)',
          }}
        >
          <img
            src="/images/story-dragon.webp"
            alt=""
            className="h-full w-full scale-105 object-cover object-center blur-[1.5px]"
          />
        </div>
      </ParallaxLayer>

      {/* Organic feathered story artwork layer 2 — Monsoon dusk (lower right, seamless dissolve) */}
      <ParallaxLayer
        offsetPx={26}
        triggerRef={sectionRef}
        className="pointer-events-none absolute bottom-[-10%] right-[8%] h-[68%] w-[64%] sm:right-[16%] sm:w-[48%] lg:right-[14%] lg:w-[42%]"
      >
        <div
          aria-hidden="true"
          className="h-full w-full opacity-38"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 66% 62% at 50% 56%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 44%, rgba(0,0,0,0) 76%)',
            maskImage:
              'radial-gradient(ellipse 66% 62% at 50% 56%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 44%, rgba(0,0,0,0) 76%)',
          }}
        >
          <img
            src="/images/story-monsoon-letters.webp"
            alt=""
            className="h-full w-full scale-105 object-cover object-center blur-[2px]"
          />
        </div>
      </ParallaxLayer>

      {/* Volumetric lavender lighting blooming naturally behind the focal point */}
      <ParallaxLayer
        offsetPx={-24}
        triggerRef={sectionRef}
        className="pointer-events-none absolute inset-0"
      >
        <div
          aria-hidden="true"
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 72% 48%, rgba(184,146,242,0.22) 0%, rgba(139,95,214,0.09) 28%, transparent 58%)',
          }}
        />
      </ParallaxLayer>

      {/* Seamless obsidian fades anchoring copy left and melting top/bottom into #09080C */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, #09080C 0%, rgba(9,8,12,0.22) 22%, rgba(9,8,12,0.26) 72%, #09080C 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #09080C 0%, rgba(9,8,12,0.86) 36%, rgba(9,8,12,0.34) 62%, rgba(9,8,12,0.55) 100%)',
        }}
      />

      {/* Open borderless composition aligned to global 1360px grid */}
      <div className="relative z-10 mx-auto grid max-w-[1360px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left: Pure floating editorial headline, copy, and CTAs */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3.5">
            <WordReveal
              as="p"
              text="Your Next Chapter Awaits"
              className="eyebrow text-[10.5px] text-[#D4B8FF]/85"
            />
            <span
              aria-hidden="true"
              className="h-px w-20 bg-gradient-to-r from-[#B892F2]/50 to-transparent"
            />
          </div>

          <WordReveal
            as="h2"
            staggerMs={55}
            baseDelayMs={70}
            className="font-display mt-5 text-[44px] font-medium leading-[1.0] tracking-[-0.02em] text-white sm:text-[54px] xl:text-[62px]"
          >
            Continue Your Story
            <br />
            with <span className="lavender-accent italic font-normal">Convico</span>
          </WordReveal>

          <WordReveal
            as="p"
            staggerMs={16}
            baseDelayMs={190}
            text="Step inside serialized AI stories, shape every scene in English or Hinglish, and build your own worlds in Vico AI Studio."
            className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-white/70 sm:text-[16px]"
          />

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#09080C] shadow-[0_16px_44px_rgba(255,255,255,0.18)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
            >
              Download App
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              to="/stories"
              className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-white/85 transition-colors hover:text-[#D4B8FF]"
            >
              <span>Browse Stories</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Quiet metadata strip floating directly on canvas */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[12px] font-medium text-white/55">
            {CTA_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-[#C3A2F7]/90" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Right: Floating full-bleed phone scene melting organically into background */}
        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end lg:pr-6 xl:pr-12">
          <ParallaxLayer offsetPx={-18} triggerRef={sectionRef} className="relative">
            {/* Soft ambient glow pooling behind the device (zero-cost radial gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[360px] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  'radial-gradient(circle, rgba(184,146,242,0.26) 0%, rgba(139,95,214,0.08) 42%, transparent 70%)',
              }}
            />

            {/* Full-bleed sleek glass phone silhouette — zero outer chassis box or inner boxes */}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Convico on Google Play"
              className="group relative block h-[430px] w-[264px] overflow-hidden rounded-[38px] bg-[#0B0912] ring-1 ring-white/[0.16] shadow-[0_48px_110px_-20px_rgba(0,0,0,0.95),0_0_80px_-24px_rgba(184,146,242,0.4)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[468px] sm:w-[288px] lg:-rotate-[3deg] lg:hover:rotate-0 lg:hover:scale-[1.02]"
            >
              {/* Full-bleed vertical story world filling entire screen */}
              <img
                src="/images/story-tomorrow.webp"
                alt="The Boy Who Could Steal Tomorrow live scene inside the Convico app"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />

              {/* Seamless obsidian gradient dissolving lower screen for floating chat dialogue */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9,8,12,0.97) 0%, rgba(9,8,12,0.82) 34%, rgba(9,8,12,0.18) 62%, rgba(9,8,12,0.48) 100%)',
                }}
              />

              {/* Delicate inner top rim reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#D4B8FF]/[0.1] to-transparent"
              />

              {/* Minimal speaker pill */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-3 h-1.5 w-14 -translate-x-1/2 rounded-full bg-black/55 backdrop-blur-sm"
              />

              {/* Subtle live scene label */}
              <div className="absolute left-5 top-8 inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/85">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C3A2F7]" />
                <span>Live Scene · Aarav</span>
              </div>

              {/* Floating dialogue integrated directly over the artwork */}
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-[22px] font-medium leading-[1.08] tracking-[-0.01em] text-white sm:text-[24px]">
                  Steal Tomorrow
                </p>

                <p className="mt-2 font-display text-[15px] italic leading-[1.35] text-white/90 sm:text-[16px]">
                  “It’s 11:42 PM. Whose tomorrow are you willing to borrow?”
                </p>

                <div className="mt-3 ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#B892F2]/25 px-3.5 py-2 text-[11px] leading-snug text-white backdrop-blur-md">
                  Wait on the roof. Don’t turn the watch back yet.
                </div>

                {/* Whisper-quiet composer bar */}
                <div className="mt-3 flex items-center justify-between gap-2 rounded-full bg-white/[0.08] py-1.5 pl-4 pr-1.5 backdrop-blur-md">
                  <span className="truncate text-[10.5px] text-white/55">
                    Shape what happens next…
                  </span>
                  <span className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-white text-[#09080C] transition-colors group-hover:bg-[#D4B8FF]">
                    <Send className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </a>

            {/* Soft atmospheric floor fade melting the very base of the phone into the night floor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-12 -bottom-6 h-12 bg-gradient-to-t from-[#09080C] via-[#09080C]/70 to-transparent"
            />
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
