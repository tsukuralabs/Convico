import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronDown,
  Coins,
  Globe,
  Mail,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import WordReveal from '../components/common/WordReveal';
import {
  PRIVACY_POLICY_META,
  PRIVACY_POLICY_SECTIONS,
  type PolicyBlock,
  type PolicySection,
} from '../data/privacyPolicy';
import { TERMS_META, TERMS_SECTIONS } from '../data/termsConditions';
import { buildGmailComposeUrl } from '../config/appLinks';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

interface QuickLink {
  href: string;
  icon: LucideIcon;
  label: string;
}

function renderPolicyText(text: string) {
  const parts = text.split(/(Section 7|Section 13)/g);
  return parts.map((part, idx) => {
    if (part === 'Section 7') {
      return (
        <a
          key={`${part}-${idx}`}
          href="#data-retention-and-account-deletion"
          className="text-[#C3A2F7] underline decoration-[#C3A2F7]/35 underline-offset-4 transition-colors hover:text-[#E2D1FF] hover:decoration-[#E2D1FF]"
        >
          {part}
        </a>
      );
    }
    if (part === 'Section 13') {
      return (
        <a
          key={`${part}-${idx}`}
          href="#grievance-redressal"
          className="text-[#C3A2F7] underline decoration-[#C3A2F7]/35 underline-offset-4 transition-colors hover:text-[#E2D1FF] hover:decoration-[#E2D1FF]"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

function PolicyBlockRenderer({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p
          className={
            block.emphasis === 'strong'
              ? 'text-[14.5px] font-medium leading-[1.72] text-white/90 sm:text-[15px]'
              : 'text-[14.5px] leading-[1.75] text-white/68 sm:text-[15px]'
          }
        >
          {renderPolicyText(block.text)}
        </p>
      );

    case 'bullets':
      return (
        <ul className="space-y-2.5 pl-1">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[14.5px] leading-[1.7] text-white/68 sm:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B892F2]/80"
              />
              <span>
                {item.label && (
                  <strong className="font-semibold text-white/92">{item.label}: </strong>
                )}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      );

    case 'numbered':
      return (
        <ol className="space-y-2.5">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 text-[14.5px] leading-[1.7] text-white/68 sm:text-[15px]"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[11px] font-semibold tabular-nums text-[#C3A2F7]">
                {idx + 1}
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      );

    case 'placeholder':
      return (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300/25 bg-amber-300/[0.05] px-4 py-3.5 text-[13.5px] leading-[1.6] text-amber-100/90">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/90" />
          <div>
            {block.label && (
              <span className="font-semibold text-amber-100">{block.label}: </span>
            )}
            <span className="font-medium tracking-[0.01em]">{block.text}</span>
          </div>
        </div>
      );

    case 'keyValue':
      return (
        <dl className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111017]">
          {block.items.map((item) => (
            <div
              key={item.label}
              className="grid gap-1.5 px-5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45 sm:col-span-4">
                {item.label}
              </dt>
              <dd className="text-[14px] leading-relaxed text-white/85 sm:col-span-8">
                {item.href ? (
                  item.href.startsWith('/') ? (
                    <Link
                      to={item.href}
                      className="inline-flex items-center gap-1.5 font-medium text-[#C3A2F7] transition-colors hover:text-[#E2D1FF]"
                    >
                      {item.value}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={
                        item.href.startsWith('http') ? 'noopener noreferrer' : undefined
                      }
                      className="inline-flex items-center gap-1.5 font-medium text-[#C3A2F7] transition-colors hover:text-[#E2D1FF]"
                    >
                      {item.value}
                      {item.href.startsWith('http') && (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      )}
                    </a>
                  )
                ) : item.isPlaceholder ? (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/25 bg-amber-300/[0.06] px-2.5 py-0.5 text-[12.5px] font-medium text-amber-100/90">
                    <AlertTriangle className="h-3 w-3 shrink-0 text-amber-300/90" />
                    {item.value}
                  </span>
                ) : (
                  <span className="font-medium text-white/92">{item.value}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
  }
}

interface LegalDocumentViewProps {
  titleMain: string;
  titleAccent: string;
  description: string;
  website: string;
  supportEmail: string;
  quickLinks: QuickLink[];
  sections: PolicySection[];
  tocLabel: string;
  crossLink: { to: string; label: string };
}

function LegalDocumentView({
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
  const [activeId, setActiveId] = useState(sections[0].id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    setActiveId(sections[0].id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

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

const PRIVACY_QUICK_LINKS: QuickLink[] = [
  { href: '#ai-processing-and-story-memory', icon: Sparkles, label: 'AI & Data' },
  { href: '#data-retention-and-account-deletion', icon: Trash2, label: 'Delete Account' },
  { href: '#contact-us', icon: ShieldCheck, label: 'Contact' },
];

const TERMS_QUICK_LINKS: QuickLink[] = [
  { href: '#ai-generated-content', icon: Sparkles, label: 'AI Content' },
  { href: '#moments-payments-and-digital-purchases', icon: Coins, label: 'Moments & Refunds' },
  { href: '#terms-contact-us', icon: ShieldCheck, label: 'Contact' },
];

export default function LegalPage({ mode }: LegalPageProps) {
  if (mode === 'privacy') {
    return (
      <LegalDocumentView
        titleMain="Privacy"
        titleAccent="Policy"
        description="How Convico collects, uses, and protects your information across our website and app."
        website={PRIVACY_POLICY_META.website}
        supportEmail={PRIVACY_POLICY_META.supportEmail}
        quickLinks={PRIVACY_QUICK_LINKS}
        sections={PRIVACY_POLICY_SECTIONS}
        tocLabel="Privacy policy table of contents"
        crossLink={{ to: '/terms', label: 'Terms & Conditions' }}
      />
    );
  }

  return (
    <LegalDocumentView
      titleMain="Terms &"
      titleAccent="Conditions"
      description="The rules and guidelines for using Convico, our stories, AI features, and in-app purchases."
      website={TERMS_META.website}
      supportEmail={TERMS_META.supportEmail}
      quickLinks={TERMS_QUICK_LINKS}
      sections={TERMS_SECTIONS}
      tocLabel="Terms and conditions table of contents"
      crossLink={{ to: '/privacy-policy', label: 'Privacy Policy' }}
    />
  );
}
