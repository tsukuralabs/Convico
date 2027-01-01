import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Globe, Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { buildGmailComposeUrl } from '../../../utils/mail';
import WordReveal from '../../../components/motion/WordReveal';
import { useActiveSectionObserver } from '../hooks/useActiveSectionObserver';
import type { PolicySection } from '../types/legal.types';
import PolicyBlockRenderer from './PolicyBlockRenderer';

export interface LegalQuickLink {
  href: string;
  icon: LucideIcon;
  label: string;
}

interface LegalDocumentViewProps {
  titleMain: string;
  titleAccent: string;
  description: string;
  website: string;
  supportEmail: string;
  quickLinks: LegalQuickLink[];
  sections: PolicySection[];
  tocLabel: string;
  crossLink: { to: string; label: string };
}

export default function LegalDocumentView({
  titleMain,
  titleAccent,
  description,
  website,
  supportEmail,
  quickLinks,
  sections,
  tocLabel,
  crossLink,
}: LegalDocumentViewProps) {
  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const activeId = useActiveSectionObserver(sectionIds);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#09080C] text-[#F4F2F8]">
      {/* Atmospheric editorial header */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#09080C] pb-12 pt-28 sm:pb-14 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 72% 18%, rgba(184,146,242,0.14) 0%, rgba(139,95,214,0.04) 42%, transparent 72%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <WordReveal as="span" immediate text="Legal" className="eyebrow" />
              <span aria-hidden="true" className="h-px w-16 bg-white/15" />
            </div>

            <WordReveal
              as="h1"
              immediate
              staggerMs={60}
              baseDelayMs={80}
              className="font-display mt-5 text-[48px] font-medium leading-[1.0] tracking-[-0.02em] text-white sm:text-[62px] lg:text-[68px]"
            >
              {titleMain}{' '}
              <span className="lavender-accent italic font-normal">{titleAccent}</span>
            </WordReveal>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-white/65 sm:text-[16px]">
              {description}
            </p>

            {/* Quick jump pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {quickLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="glass-outline-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium text-white/85"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#C3A2F7]" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quiet meta strip */}
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-white/[0.08] pt-5 text-[12.5px] text-white/55">
            <span className="inline-flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-[#C3A2F7]/85" />
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="link-hover"
              >
                convico.in
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#C3A2F7]/85" />
              <a
                href={buildGmailComposeUrl(supportEmail)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email ${supportEmail} via Gmail (opens in a new tab)`}
                className="link-hover"
              >
                {supportEmail}
              </a>
            </span>
            <span className="ml-auto hidden sm:inline">
              <Link to={crossLink.to} className="link-hover text-white/60">
                {crossLink.label}
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* Main two-column document body */}
      <section className="mx-auto max-w-[1360px] px-5 pb-20 pt-10 sm:px-8 sm:pt-12 lg:px-12 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mobile collapsible TOC */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-white/[0.1] bg-[#111017] px-5 py-3.5 text-left text-[13px] font-medium text-white"
            >
              <span>Jump to section ({sections.length})</span>
              <ChevronDown
                className={`h-4 w-4 text-[#C3A2F7] transition-transform duration-200 ${mobileTocOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>
            {mobileTocOpen && (
              <nav
                aria-label={tocLabel}
                className="mt-2 max-h-72 overflow-y-auto rounded-2xl border border-white/[0.08] bg-[#111017] p-3"
              >
                <ul className="space-y-0.5">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setMobileTocOpen(false)}
                        className={`flex items-baseline gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors ${activeId === section.id
                            ? 'bg-[#B892F2]/12 font-medium text-[#D4B8FF]'
                            : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                          }`}
                      >
                        <span className="w-5 shrink-0 text-[11px] font-semibold tabular-nums text-[#C3A2F7]/75">
                          {section.number}.
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {/* Desktop sticky TOC */}
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label={tocLabel}
              className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
            >
              <p className="eyebrow mb-4 text-[10.5px] text-white/45">Contents</p>
              <ul className="space-y-0.5 border-l border-white/[0.08]">
                {sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={`-ml-px flex items-baseline gap-2.5 border-l py-1.5 pl-4 text-[12.5px] leading-snug transition-colors ${isActive
                            ? 'border-[#C3A2F7] font-medium text-white'
                            : 'border-transparent text-white/50 hover:border-white/25 hover:text-white/85'
                          }`}
                      >
                        <span
                          className={`w-4 shrink-0 text-[11px] tabular-nums ${isActive ? 'text-[#C3A2F7]' : 'text-white/35'
                            }`}
                        >
                          {section.number}.
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Policy content column */}
          <article className="max-w-[780px] lg:col-span-9">
            <div className="divide-y divide-white/[0.08]">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 py-9 first:pt-0 sm:py-11"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono-label text-[12px] font-semibold tabular-nums text-[#C3A2F7]">
                      {section.number.padStart(2, '0')}
                    </span>
                    <h2 className="font-display text-[29px] font-medium leading-[1.12] tracking-[-0.015em] text-white sm:text-[34px]">
                      {section.title}
                    </h2>
                  </div>

                  {section.blocks && (
                    <div className="mt-5 space-y-4">
                      {section.blocks.map((block, idx) => (
                        <PolicyBlockRenderer key={idx} block={block} />
                      ))}
                    </div>
                  )}

                  {section.subsections && (
                    <div className="mt-7 space-y-7">
                      {section.subsections.map((sub) => (
                        <div
                          key={sub.id}
                          id={sub.id}
                          className="scroll-mt-24 border-l border-white/[0.1] pl-5 sm:pl-6"
                        >
                          <h3 className="flex flex-wrap items-baseline gap-2.5 text-[16.5px] font-semibold tracking-[-0.01em] text-white sm:text-[17.5px]">
                            <span className="text-[12px] font-semibold tabular-nums text-[#C3A2F7]">
                              {sub.number}
                            </span>
                            <span>{sub.title}</span>
                          </h3>
                          <div className="mt-3.5 space-y-3.5">
                            {sub.blocks.map((block, idx) => (
                              <PolicyBlockRenderer key={idx} block={block} />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
