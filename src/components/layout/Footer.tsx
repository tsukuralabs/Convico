import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { APP_CONFIG, type SocialLink } from '../../config/appLinks';
import { FOOTER_NAV_GROUPS } from '../../data/company';
import { LAYOUT } from '../../theme/theme';
import ConvicoLogo from '../common/ConvicoLogo';

interface FooterProps {
  onOpenAppModal?: (contextNote?: string) => void;
}

const SOCIAL_ICONS: Partial<Record<SocialLink['id'], ReactNode>> = {
  x: (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.81zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
};

function renderTagline(tagline: string) {
  const words = tagline.trim().split(' ');
  if (words.length < 2) return tagline;
  const lastWord = words.pop();
  return (
    <>
      {words.join(' ')}{' '}
      <span className="italic font-normal text-[#C3A2F7]">{lastWord}</span>
    </>
  );
}

export default function Footer(_props: FooterProps) {
  const verifiedSocialLinks = APP_CONFIG.socialLinks.filter(
    (link) =>
      link.url.startsWith('https://') &&
      !link.url.startsWith(APP_CONFIG.website) &&
      link.url !== 'https://www.convico.in'
  );

  const linkClassName =
    'link-hover group inline-flex max-w-full flex-col items-start py-0.5 text-[13.5px] leading-snug text-[#F4F2F8]/72 transition-colors duration-200 hover:text-white active:text-[#C3A2F7] motion-reduce:transition-none';

  return (
    <footer className="relative overflow-x-clip border-t border-white/[0.08] bg-[#09080C] text-[#F4F2F8]">
      {/* Restrained top hairline accent echoing the editorial rhythm of the site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C3A2F7]/30 to-transparent"
      />

      <div className={`${LAYOUT.containerClass} py-14 sm:py-16 lg:py-20`}>
        {/* Upper Editorial Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand Introduction */}
          <div className="min-w-0 lg:col-span-5">
            <Link
              to="/"
              aria-label={`${APP_CONFIG.appName} — Back to home`}
              className="inline-flex text-[#F4F2F8] transition-opacity duration-200 hover:opacity-90 active:opacity-75 motion-reduce:transition-none"
            >
              <ConvicoLogo className="h-7 w-7 text-current" uppercase />
            </Link>

            <h2 className="font-display mt-6 max-w-[420px] text-[34px] font-medium leading-[1.06] tracking-[-0.02em] text-[#F4F2F8] sm:text-[40px] lg:text-[44px]">
              {renderTagline(APP_CONFIG.tagline)}
            </h2>

            <p className="mt-4 max-w-[410px] text-[14px] leading-[1.68] text-[#948FA6] sm:text-[14.5px]">
              {APP_CONFIG.footerDescription}
            </p>

            {/* Primary Store CTA */}
            <div className="mt-8">
              <a
                href={APP_CONFIG.stores.android.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get started with Convico on Google Play (opens in a new tab)"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-[#09080C] transition-all duration-200 hover:bg-[#F3EEFC] active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <span>Get started with Convico</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />
              </a>
            </div>
          </div>

          {/* Navigation Columns (user-essential only) */}
          <div className="grid min-w-0 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:pt-1">
            {FOOTER_NAV_GROUPS.map((group) => (
              <nav
                key={group.id}
                aria-labelledby={`footer-heading-${group.id}`}
                className="min-w-0"
              >
                <h3
                  id={`footer-heading-${group.id}`}
                  className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#948FA6]"
                >
                  {group.heading}
                </h3>

                <ul className="mt-4 flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={`${group.id}-${item.label}`} className="min-w-0">
                      {item.isExternal ? (
                        <a
                          href={item.to}
                          target={item.openInNewTab ? '_blank' : undefined}
                          rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                          aria-label={item.ariaLabel}
                          className={linkClassName}
                        >
                          <span>{item.label}</span>
                          {item.meta && (
                            <span className="mt-0.5 max-w-full break-all text-[12px] font-normal text-[#948FA6] transition-colors duration-200 group-hover:text-[#C3A2F7] motion-reduce:transition-none">
                              {item.meta}
                            </span>
                          )}
                        </a>
                      ) : (
                        <Link
                          to={item.to}
                          aria-label={item.ariaLabel}
                          className={linkClassName}
                        >
                          <span>{item.label}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Brand Closing Area */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/[0.08] pt-8 sm:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-[12.5px] leading-relaxed text-[#948FA6]">
              © {APP_CONFIG.copyrightYear} {APP_CONFIG.developer}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#948FA6]">
              <span>CIN: {APP_CONFIG.cin}</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span>{APP_CONFIG.recognition}</span>
            </div>

            {/* Social links render only when verified official profile URLs are configured */}
            {verifiedSocialLinks.length > 0 && (
              <div
                aria-label="Official social media profiles"
                className="mt-2 flex items-center gap-4 text-[#948FA6]"
              >
                {verifiedSocialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Convico on ${social.label} (opens in a new tab)`}
                    className="link-icon-hover hover:text-[#C3A2F7] motion-reduce:transition-none motion-reduce:hover:transform-none"
                  >
                    {SOCIAL_ICONS[social.id] ?? social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <p className="font-display text-[17px] italic leading-snug tracking-[-0.005em] text-[#F4F2F8]/68 lg:text-right">
            {APP_CONFIG.closingStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}
