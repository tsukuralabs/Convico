import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';
import { LAYOUT } from '../../theme/theme';
import ConvicoLogo from '../common/ConvicoLogo';

interface NavbarProps {
  onOpenAppModal: (contextNote?: string) => void;
  onOpenDemo?: () => void;
}

const NAV_ITEMS: Array<{
  href: string;
  hash?: string;
  label: string;
  route?: boolean;
}> = [
  { href: '/stories', label: 'Stories', route: true },
  { href: '/#vico-studio', hash: 'vico-studio', label: 'Vico Studio' },
  { href: '/#core-features', hash: 'core-features', label: 'Features' },
  { href: '/about', label: 'About', route: true },
];

export function scrollToSectionId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - LAYOUT.headerHeight
  );
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  return true;
}

export default function Navbar({ onOpenAppModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  const scrolledRef = useRef(false);
  const activeKeyRef = useRef('');
  const lockUntilRef = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      const next = location.pathname.startsWith('/stories') ? '/stories' : location.pathname;
      activeKeyRef.current = next;
      setActiveKey(next);
    } else if (location.hash) {
      const next = `/${location.hash}`;
      activeKeyRef.current = next;
      setActiveKey(next);
      lockUntilRef.current = performance.now() + 900;
    } else {
      activeKeyRef.current = '';
      setActiveKey('');
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 24;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (location.pathname !== '/') return;
      // Avoid ping-ponging the active indicator while a user-initiated smooth scroll is in flight.
      if (performance.now() < lockUntilRef.current) return;

      const triggerY = window.innerHeight * 0.42;
      const featuresEl = document.getElementById('core-features');
      const vicoEl = document.getElementById('vico-studio');
      const featuresRect = featuresEl?.getBoundingClientRect();
      const vicoRect = vicoEl?.getBoundingClientRect();

      let nextKey = '';
      if (featuresRect && featuresRect.top <= triggerY && featuresRect.bottom > LAYOUT.headerHeight) {
        nextKey = '/#core-features';
      } else if (vicoRect && vicoRect.top <= triggerY && vicoRect.bottom > LAYOUT.headerHeight) {
        nextKey = '/#vico-studio';
      }

      if (nextKey !== activeKeyRef.current) {
        activeKeyRef.current = nextKey;
        setActiveKey(nextKey);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [location.pathname]);

  const handleSectionClick = (hash: string) => {
    const nextKey = `/#${hash}`;
    activeKeyRef.current = nextKey;
    setActiveKey(nextKey);
    setMobileOpen(false);
    lockUntilRef.current = performance.now() + 950;

    if (location.pathname === '/') {
      window.history.replaceState(null, '', nextKey);
      scrollToSectionId(hash);
      return;
    }

    navigate(nextKey);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 motion-reduce:transition-none ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#09080C]/88 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#09080C]/82 via-[#09080C]/32 to-transparent'
      }`}
    >
      {/* Restrained lavender bottom hairline when scrolled, echoing the footer */}
      {scrolled && !mobileOpen && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C3A2F7]/25 to-transparent"
        />
      )}

      <div className={`${LAYOUT.containerClass} flex h-18 items-center justify-between gap-4`}>
        {/* Left: Convico wordmark + circular monogram */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              lockUntilRef.current = performance.now() + 800;
              activeKeyRef.current = '';
              setActiveKey('');
              const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
              ).matches;
              window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
          }}
          className="shrink-0 text-[#F4F2F8] transition-opacity duration-200 hover:opacity-90 active:opacity-75 motion-reduce:transition-none"
          aria-label="Convico Home"
        >
          <ConvicoLogo className="h-7 w-7 text-current" />
        </Link>

        {/* Center: Open, borderless editorial navigation (zero boxy capsule) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center md:flex md:gap-6 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeKey === item.href;
            const sharedClasses = `relative inline-flex items-center py-2 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 active:text-[#C3A2F7] motion-reduce:transition-none ${
              isActive ? 'text-white' : 'text-[#F4F2F8]/62 hover:text-white'
            }`;

            const indicator = (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0.5 h-px origin-left bg-gradient-to-r from-[#C3A2F7] to-[#B892F2]/70 transition-transform duration-300 motion-reduce:transition-none ${
                  isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                }`}
              />
            );

            if (item.route) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    activeKeyRef.current = item.href;
                    setActiveKey(item.href);
                  }}
                  className={`group ${sharedClasses}`}
                >
                  <span>{item.label}</span>
                  {indicator}
                </Link>
              );
            }

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => item.hash && handleSectionClick(item.hash)}
                className={`group cursor-pointer ${sharedClasses}`}
              >
                <span>{item.label}</span>
                {indicator}
              </button>
            );
          })}
        </nav>

        {/* Right: Outlined pill CTA */}
        <div className="hidden items-center md:flex">
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get the Convico app on Google Play (opens in a new tab)"
            className="glass-outline-btn group inline-flex items-center gap-2 rounded-full px-5 py-2 text-[12.5px] font-medium text-white motion-reduce:transition-none"
          >
            <span>Get the App</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
            />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="glass-outline-btn inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09080C]/98 px-5 pb-6 pt-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col divide-y divide-white/[0.07]" aria-label="Mobile navigation">
            <Link
              to="/stories"
              className={`py-3 text-[15px] font-medium transition-colors hover:text-white ${
                activeKey === '/stories' ? 'text-[#C3A2F7]' : 'text-[#F4F2F8]/88'
              }`}
            >
              Stories
            </Link>
            <button
              type="button"
              onClick={() => handleSectionClick('vico-studio')}
              className={`cursor-pointer py-3 text-left text-[15px] font-medium transition-colors hover:text-white ${
                activeKey === '/#vico-studio' ? 'text-[#C3A2F7]' : 'text-[#F4F2F8]/88'
              }`}
            >
              Vico Studio
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('core-features')}
              className={`cursor-pointer py-3 text-left text-[15px] font-medium transition-colors hover:text-white ${
                activeKey === '/#core-features' ? 'text-[#C3A2F7]' : 'text-[#F4F2F8]/88'
              }`}
            >
              Features
            </button>
            <Link
              to="/about"
              className={`py-3 text-[15px] font-medium transition-colors hover:text-white ${
                activeKey === '/about' ? 'text-[#C3A2F7]' : 'text-[#F4F2F8]/88'
              }`}
            >
              About
            </Link>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 text-[12.5px] text-[#948FA6]">
              <Link to="/vision" className="transition-colors hover:text-white">
                Vision
              </Link>
              <Link to="/team" className="transition-colors hover:text-white">
                Team
              </Link>
              <Link to="/contact" className="transition-colors hover:text-white">
                Contact
              </Link>
            </div>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAppModal();
            }}
            className="mt-6 w-full cursor-pointer rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#09080C] transition-colors hover:bg-[#F3EEFC] motion-reduce:transition-none"
          >
            Get the App
          </button>
        </div>
      )}
    </header>
  );
}
