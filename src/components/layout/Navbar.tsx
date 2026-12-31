import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';
import ConvicoLogo from '../common/ConvicoLogo';

interface NavbarProps {
  onOpenAppModal: (contextNote?: string) => void;
  onOpenDemo?: () => void;
}

const HEADER_HEIGHT = 72;

const NAV_ITEMS: Array<{
  href: string;
  hash?: string;
  label: string;
  route?: boolean;
}> = [
  { href: '/#the-gap', hash: 'the-gap', label: 'The Gap' },
  { href: '/#vico-studio', hash: 'vico-studio', label: 'Vico Studio' },
  { href: '/about', label: 'About Us', route: true },
];

export function scrollToSectionId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT);
  window.scrollTo({ top, behavior: 'smooth' });
  return true;
}

export default function Navbar({ onOpenAppModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string>('/#the-gap');
  const location = useLocation();
  const navigate = useNavigate();

  const scrolledRef = useRef(false);
  const activeKeyRef = useRef('/#the-gap');
  const lockUntilRef = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      activeKeyRef.current = location.pathname;
      setActiveKey(location.pathname);
    } else if (location.hash) {
      const next = `/${location.hash}`;
      activeKeyRef.current = next;
      setActiveKey(next);
      lockUntilRef.current = performance.now() + 900;
    } else {
      activeKeyRef.current = '/#the-gap';
      setActiveKey('/#the-gap');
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
      // Avoid ping-ponging the active pill while a user-initiated smooth scroll is in flight.
      if (performance.now() < lockUntilRef.current) return;

      const vico = document.getElementById('vico-studio');
      const vicoTop = vico ? vico.getBoundingClientRect().top : Infinity;
      const nextKey = vicoTop <= window.innerHeight * 0.45 ? '/#vico-studio' : '/#the-gap';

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
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#09080C]/92 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#09080C]/80 via-[#09080C]/35 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left: Circular C monogram + Convico */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              lockUntilRef.current = performance.now() + 800;
              activeKeyRef.current = '/#the-gap';
              setActiveKey('/#the-gap');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="shrink-0 text-white transition-all duration-200 hover:scale-[1.03] hover:text-[#D4B8FF]"
          aria-label="Convico Home"
        >
          <ConvicoLogo className="h-7 w-7 text-current" />
        </Link>

        {/* Center: Frosted translucent glass box nav container with zero width jitter */}
        <nav
          aria-label="Primary navigation"
          className="relative hidden items-center gap-1 rounded-[18px] border border-white/[0.08] bg-[#111017]/65 p-1.5 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md lg:flex"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 -bottom-px h-px bg-gradient-to-r from-transparent via-[#B892F2]/45 to-transparent"
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeKey === item.href;
            const sharedClasses = `relative inline-flex h-9 w-[112px] items-center justify-center rounded-xl text-[13px] leading-none transition-colors duration-200 ${
              isActive
                ? 'border border-white/[0.11] bg-white/[0.09] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                : 'border border-transparent font-medium text-white/60 hover:border-white/[0.08] hover:bg-white/[0.06] hover:text-white'
            }`;

            const label = isActive ? (
              <span className="font-display text-[15.5px] italic leading-none">
                {item.label}
              </span>
            ) : (
              item.label
            );

            if (item.route) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => {
                    activeKeyRef.current = item.href;
                    setActiveKey(item.href);
                  }}
                  className={sharedClasses}
                >
                  {label}
                </Link>
              );
            }

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => item.hash && handleSectionClick(item.hash)}
                className={`${sharedClasses} cursor-pointer`}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Right: Outlined pill button */}
        <div className="hidden items-center md:flex">
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-outline-btn group inline-flex items-center gap-2 rounded-full px-5 py-2 text-[12.5px] font-medium text-white"
          >
            Get the App
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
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
        <div className="border-t border-white/[0.08] bg-[#09080C]/98 px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleSectionClick('the-gap')}
              className="cursor-pointer rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-left text-sm font-medium text-white/85 transition-colors hover:border-white/[0.12] hover:bg-white/[0.07] hover:text-[#D4B8FF]"
            >
              The Gap
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('vico-studio')}
              className="cursor-pointer rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-left text-sm font-medium text-[#C3A2F7] transition-colors hover:border-[#B892F2]/40 hover:bg-[#B892F2]/[0.08] hover:text-white"
            >
              Vico Studio
            </button>
            <Link
              to="/stories"
              className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:border-white/[0.12] hover:bg-white/[0.07] hover:text-[#D4B8FF]"
            >
              All Stories
            </Link>
            <div className="mt-2 flex flex-wrap gap-2 pt-2 text-xs text-white/60">
              <Link
                to="/about"
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-white"
              >
                About Us
              </Link>
              <Link
                to="/vision"
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-white"
              >
                Vision
              </Link>
              <Link
                to="/team"
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-white"
              >
                Team
              </Link>
              <Link
                to="/investors"
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-white"
              >
                Investors
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-white"
              >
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
            className="mt-4 w-full cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#09080C] transition-colors hover:bg-[#F3EEFC]"
          >
            Get the App
          </button>
        </div>
      )}
    </header>
  );
}
