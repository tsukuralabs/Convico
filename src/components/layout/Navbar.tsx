import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flame, Smartphone } from 'lucide-react';
import SearchOverlay, { StorySearchIcon } from '../common/SearchOverlay';

interface NavbarProps {
  onOpenAppModal: (contextNote?: string) => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Discover', icon: Flame },
  { to: '/stories', label: 'Stories' },
  { to: '/characters', label: 'Characters' },
  { to: '/about', label: 'About' },
];

export default function Navbar({ onOpenAppModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-200 ${scrolled || mobileOpen
          ? 'border-white/[0.08] bg-[#070709]/92 backdrop-blur-xl'
          : 'border-white/[0.05] bg-[#070709]/80 backdrop-blur-md'
          }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-7 lg:px-10">
          {/* Left: Wordmark */}
          <Link
            to="/"
            className="shrink-0 focus:outline-none"
            aria-label="Convico Home"
          >
            <span className="block font-display text-[17px] font-extrabold uppercase leading-none tracking-[0.22em] text-white">
              Convico
            </span>
            <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.34em] text-[#8E8E98]">
              Stories
            </span>
          </Link>

          {/* Center: Nav links with white bottom active indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative flex h-full items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${active ? 'text-white' : 'text-[#8E8E98] hover:text-white'
                    }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-white"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Unique story-lens search icon + Get App pill */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search stories and characters (⌘K)"
              title="Search (⌘K)"
              className="glass-search group flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/85 hover:text-[#F0B26A]"
            >
              <StorySearchIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
            </button>

            <button
              type="button"
              onClick={() => onOpenAppModal()}
              className="glass-search inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold text-white hover:!bg-white hover:!text-[#070709]"
            >
              <Smartphone className="h-3.5 w-3.5" />
              Get App
            </button>
          </div>

          {/* Mobile right actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search stories and characters"
              className="glass-search flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white/85 hover:text-[#F0B26A]"
            >
              <StorySearchIcon className="h-[17px] w-[17px]" />
            </button>

            <button
              type="button"
              className="glass-search inline-flex h-9 w-9 items-center justify-center rounded-full text-white"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/[0.08] bg-[#070709] px-5 pb-6 pt-4 md:hidden">
            <nav
              className="flex flex-col divide-y divide-white/[0.07]"
              aria-label="Mobile navigation"
            >
              <Link to="/" className="py-3 text-sm font-medium text-white">
                Discover
              </Link>
              <Link to="/stories" className="py-3 text-sm font-medium text-white">
                All Stories
              </Link>
              <Link to="/characters" className="py-3 text-sm font-medium text-white">
                Characters
              </Link>
              <Link to="/#enter-story" className="py-3 text-sm font-medium text-white">
                Try a Story
              </Link>
              <div className="flex flex-wrap gap-x-5 gap-y-2 py-3 text-xs text-[#8E8E98]">
                <Link to="/about">About</Link>
                <Link to="/vision">Vision</Link>
                <Link to="/team">Team</Link>
                <Link to="/investors">Investors</Link>
                <Link to="/contact">Contact</Link>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAppModal();
                }}
                className="mt-4 w-full cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#070709]"
              >
                Get the App
              </button>
            </nav>
          </div>
        )}
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
