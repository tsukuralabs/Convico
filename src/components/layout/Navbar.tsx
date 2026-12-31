import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { GOOGLE_PLAY_URL } from '../../config/appLinks';
import ConvicoLogo from '../common/ConvicoLogo';

interface NavbarProps {
  onOpenAppModal: (contextNote?: string) => void;
  onOpenDemo?: () => void;
}

const NAV_ITEMS: Array<{
  href: string;
  label: string;
  route?: boolean;
}> = [
    { href: '/#the-gap', label: 'The Gap' },
    { href: '/#vico-studio', label: 'Vico Studio' },
    { href: '/about', label: 'About Us', route: true },
  ];

export default function Navbar(_props: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled || mobileOpen
        ? 'border-b border-white/[0.08] bg-[#09080C]/88 backdrop-blur-xl'
        : 'bg-gradient-to-b from-[#09080C]/75 via-[#09080C]/30 to-transparent'
        }`}
    >
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left: Circular C monogram + Convico */}
        <Link
          to="/"
          className="shrink-0 text-white transition-all duration-200 hover:scale-[1.03] hover:text-[#D4B8FF]"
          aria-label="Convico Home"
        >
          <ConvicoLogo className="h-7 w-7 text-current" />
        </Link>

        {/* Center: Clean single-line links matching reference */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            if (item.route) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className="link-hover text-[13px] font-medium text-white/70"
                >
                  {item.label}
                </Link>
              );
            }
            return (
              <a
                key={item.label}
                href={item.href}
                className="link-hover text-[13px] font-medium text-white/70"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Outlined pill button matching reference */}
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
          <nav className="flex flex-col divide-y divide-white/[0.07]" aria-label="Mobile navigation">
            <a
              href="/#the-gap"
              className="py-3 text-sm font-medium text-white/85 transition-all hover:pl-1.5 hover:text-[#D4B8FF]"
            >
              The Gap
            </a>
            <a
              href="/#vico-studio"
              className="py-3 text-sm font-medium text-[#C3A2F7] transition-all hover:pl-1.5 hover:text-white"
            >
              Vico Studio
            </a>
            <Link
              to="/stories"
              className="py-3 text-sm font-medium text-white/85 transition-all hover:pl-1.5 hover:text-[#D4B8FF]"
            >
              All Stories
            </Link>
            <div className="flex flex-wrap gap-x-5 gap-y-2 py-3 text-xs text-white/55">
              <Link to="/about" className="link-hover">About Us</Link>
              <Link to="/vision" className="link-hover">Vision</Link>
              <Link to="/team" className="link-hover">Team</Link>
              <Link to="/investors" className="link-hover">Investors</Link>
              <Link to="/contact" className="link-hover">Contact</Link>
            </div>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              _props.onOpenAppModal();
            }}
            className="mt-4 w-full cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#09080C] transition-all hover:scale-[1.01] hover:bg-[#F3EEFC]"
          >
            Get the App
          </button>
        </div>
      )}
    </header>
  );
}
