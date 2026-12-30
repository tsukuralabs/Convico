import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/appLinks';
import { GENRES } from '../../data/genres';

interface FooterProps {
  onOpenAppModal: (contextNote?: string) => void;
}

export default function Footer({ onOpenAppModal }: FooterProps) {
  return (
    <footer
      className="relative overflow-hidden border-t border-white/[0.1] backdrop-blur-2xl"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
      }}
    >
      {/* Subtle ambient glow behind the full-bleed glass footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-[#F0B26A]/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-white/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 py-12 sm:px-7 sm:py-14 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <span className="block font-display text-base font-extrabold uppercase tracking-[0.22em] text-white">
                Convico
              </span>
              <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.34em] text-white/50">
                Stories
              </span>
            </Link>
            <p className="mt-3.5 max-w-xs text-[13px] leading-relaxed text-white/65">
              An interactive storytelling platform built around fictional worlds,
              characters, and conversations worth returning to.
            </p>
            <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-white/40">
              {APP_CONFIG.prototypeNotice}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Genres
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-white/65">
              {GENRES.map((genre) => (
                <li key={genre.slug}>
                  <Link
                    to={`/stories/${genre.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {genre.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/65">
              <li>
                <Link to="/stories" className="transition-colors hover:text-white">
                  All Stories
                </Link>
              </li>
              <li>
                <Link to="/characters" className="transition-colors hover:text-white">
                  Characters
                </Link>
              </li>
              <li>
                <Link to="/#enter-story" className="transition-colors hover:text-white">
                  Try a Story
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAppModal()}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Mobile App
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/65">
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/vision" className="transition-colors hover:text-white">
                  Vision
                </Link>
              </li>
              <li>
                <Link to="/team" className="transition-colors hover:text-white">
                  Team
                </Link>
              </li>
              <li>
                <Link to="/investors" className="transition-colors hover:text-white">
                  Investors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-5 text-[11px] text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Convico · Prototype</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
