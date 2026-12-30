import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookMarked, Layers, Mail, Sparkles, Wand2 } from 'lucide-react';
import { APP_CONFIG, GOOGLE_PLAY_URL } from '../config/appLinks';

const CORE_PILLARS = [
  {
    index: '01',
    icon: Layers,
    title: 'Convico Originals',
    description:
      'Curated serialized AI fiction across Romance, Drama, Mystery, Thriller, Fantasy, and beyond — designed to unfold through chapters, scenes, and living conversations.',
  },
  {
    index: '02',
    icon: Wand2,
    title: 'Vico AI Studio',
    description:
      'Anyone can turn a one-line idea into an interactive story universe. Pick your genre and language, personalize the opening scene, and step straight inside.',
  },
  {
    index: '03',
    icon: BookMarked,
    title: 'Persistent Memory & Story Journal',
    description:
      'Every pivotal event, decision, and dialogue carries forward so you can revisit key moments and resume your journey without ever starting over.',
  },
  {
    index: '04',
    icon: Sparkles,
    title: 'Moments at Your Own Pace',
    description:
      'Daily story access plus optional one-time packs (80 to 2,950 Moments). One Moment equals one saved scene — never expires, with zero auto-renewing subscriptions.',
  },
];

const SNAPSHOT_STATS = [
  { label: 'Languages', value: 'EN + Hinglish', sub: 'Natural English & Roman Hinglish' },
  { label: 'Moments Packs', value: '80 – 2,950', sub: 'One-time · Never expire' },
  { label: 'Subscriptions', value: 'Zero', sub: 'No auto-renewal ever' },
  { label: 'Platform', value: 'Google Play', sub: 'Live on Android (in.convico)' },
];

const EXPLORE_LINKS = [
  { to: '/vision', label: 'Our Vision', detail: 'Where interactive storytelling is headed.' },
  { to: '/team', label: 'Our Team', detail: 'The disciplines behind Convico.' },
  { to: '/investors', label: 'Investors', detail: 'Product thesis and walkthrough requests.' },
  { to: '/contact', label: 'Contact Us', detail: 'Collaborations, press, and support.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#09080C] text-[#F4F2F8]">
      {/* Band 01 — Full-bleed Atmospheric About Hero */}
      <section className="relative flex min-h-[520px] items-end overflow-hidden bg-[#09080C] pb-16 pt-32 sm:min-h-[560px] sm:pb-20 sm:pt-36">
        <img
          src="/images/hero-eclipse-castle.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_35%] opacity-38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #09080C 0%, rgba(9,8,12,0.9) 42%, rgba(9,8,12,0.5) 75%, rgba(9,8,12,0.72) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #09080C 0%, rgba(9,8,12,0.22) 48%, rgba(9,8,12,0.68) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="eyebrow">About Us</span>
              <span aria-hidden="true" className="h-px w-20 bg-white/15" />
            </div>

            <h1 className="font-display mt-5 text-[50px] font-medium leading-[1.0] tracking-[-0.02em] text-white sm:text-[64px] lg:text-[74px]">
              Every Reply Changes
              <br />
              the <span className="lavender-accent italic font-normal">Story</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.68] text-white/70 sm:text-[17px]">
              <span className="font-semibold text-white">{APP_CONFIG.fullTitle}</span> is
              an interactive AI storytelling and roleplay platform built by{' '}
              <span className="text-white/90">{APP_CONFIG.developer}</span>. Instead of
              passively watching or reading, you speak directly inside scenes — in English
              or Roman Hinglish — where every choice shapes what happens next.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#09080C] shadow-[0_12px_36px_rgba(255,255,255,0.14)] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
              >
                Get the App
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                to="/stories"
                className="glass-outline-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-medium text-white"
              >
                Explore Stories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Band 02 — What We Build (Seamless hairline rows, zero boxes) */}
      <section className="relative bg-[#09080C] py-16 sm:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="eyebrow">What We Build</p>
              <h2 className="font-display mt-4 text-[38px] font-medium leading-[1.04] tracking-[-0.015em] text-white sm:text-[46px]">
                Built for readers, roleplayers &amp;{' '}
                <span className="lavender-accent italic font-normal">creators</span>
              </h2>
              <p className="mt-4 text-[14.5px] leading-[1.65] text-white/60">
                Stories shouldn’t feel distant. Convico brings imagination, reading,
                and real participation into one intimate space.
              </p>
              <a
                href={`mailto:${APP_CONFIG.email}`}
                className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#C3A2F7] transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {APP_CONFIG.email}
              </a>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.index}
                    className="grid gap-4 py-7 sm:grid-cols-12 sm:items-start sm:gap-6"
                  >
                    <div className="flex items-center gap-3.5 sm:col-span-5">
                      <span className="font-mono-label text-[11px] font-semibold text-[#C3A2F7]">
                        {pillar.index}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <h3 className="font-display text-[23px] font-medium leading-snug text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-[14px] leading-[1.65] text-white/60 sm:col-span-7">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Band 03 — Open Minimalist Product Snapshot */}
      <section className="relative bg-[#09080C] py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4 lg:gap-10 lg:px-12">
          {SNAPSHOT_STATS.map((stat) => (
            <div key={stat.label} className="border-l border-white/[0.12] pl-5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/45">
                {stat.label}
              </p>
              <p className="font-display mt-2 text-3xl font-medium tracking-[-0.01em] text-white sm:text-[36px]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-white/55">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Band 04 — Company Directory (Clean hairline rows, zero boxes) */}
      <section className="relative bg-[#09080C] py-14 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <span className="eyebrow">Go Deeper</span>
            <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-8 grid divide-y divide-white/[0.08] border-b border-white/[0.08] sm:grid-cols-2 sm:gap-x-12 sm:divide-y-0">
            {EXPLORE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-center justify-between gap-4 border-t border-white/[0.08] py-6 transition-colors hover:border-[#B892F2]/60"
              >
                <div>
                  <h3 className="font-display text-[26px] font-medium text-white transition-colors group-hover:text-[#C3A2F7]">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-white/55">{item.detail}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C3A2F7]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 05 — Seamless Full-Bleed Eclipse CTA */}
      <section className="relative overflow-hidden bg-[#09080C] py-20 sm:py-24">
        <img
          src="/images/cta-eclipse-horizon.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[24%_58%] opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, #09080C 0%, rgba(9,8,12,0.38) 30%, rgba(9,8,12,0.38) 70%, #09080C 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #09080C 0%, rgba(9,8,12,0.48) 28%, rgba(16,12,26,0.6) 60%, #09080C 100%)',
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="eyebrow text-[10px] text-white/60">Your Next Chapter Awaits</p>
            <h2 className="font-display mt-3 text-[36px] font-medium tracking-[-0.015em] text-white sm:text-[46px]">
              Step into <span className="lavender-accent italic font-normal">Convico</span> today
            </h2>
            <p className="mt-2 text-[14px] text-white/65">
              Download on Android or create your own story world in Vico AI Studio.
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
    </main>
  );
}
