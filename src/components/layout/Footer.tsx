import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/appLinks';
import ConvicoLogo from '../common/ConvicoLogo';

interface FooterProps {
  onOpenAppModal?: (contextNote?: string) => void;
}

export default function Footer(_props: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09080C]">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 py-7 sm:px-8 md:flex-row md:items-center lg:px-12">
        {/* Left: Monogram + divider + tagline */}
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/" className="text-white transition-opacity hover:opacity-90">
            <ConvicoLogo className="h-7 w-7 text-white" uppercase />
          </Link>
          <span aria-hidden="true" className="hidden h-5 w-px bg-white/15 sm:inline-block" />
          <p className="text-xs text-white/50">
            Crafted by dreamers. Built for storytellers.
          </p>
        </div>

        {/* Right: Minimal links + crisp social icons */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/55"
          >
            <Link to="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
            <Link to="/about" className="transition-colors hover:text-white">
              About
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </nav>

          <div className="flex items-center gap-3.5 text-white/55">
            {/* X */}
            <a
              href={APP_CONFIG.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Convico on X"
              className="transition-colors hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href={APP_CONFIG.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Convico on Instagram"
              className="transition-colors hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            {/* YouTube */}
            <a
              href={APP_CONFIG.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Convico on YouTube"
              className="transition-colors hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.81zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
              </svg>
            </a>
            {/* Mail */}
            <a
              href={`mailto:${APP_CONFIG.email}`}
              aria-label={`Email ${APP_CONFIG.email}`}
              className="transition-colors hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
