import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  onBookClick: () => void;
  savedCount: number;
}

const NAV_LINKS = [
  { label: 'Programs', href: '#destinations' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Journey', href: '#journey' },
  { label: 'Stories', href: '#stories' },
  { label: 'Consultation', href: '#consultation' },
];

export default function Navbar({ onBookClick, savedCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 rounded-2xl px-4 transition-all duration-200 sm:h-16 sm:px-6 ${
          scrolled
            ? 'bg-[#0e2242]/92 border border-[#a8c8f0]/24 shadow-[0_14px_38px_-12px_rgba(3,9,22,0.82)]'
            : 'bg-[#1a345c]/70 border border-[#a8c8f0]/18 shadow-[0_12px_30px_-14px_rgba(3,9,22,0.65)]'
        }`}
        style={{ backdropFilter: 'blur(14px)' }}
      >
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#top"
          className="focus-ring flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-[17px] font-semibold tracking-tight text-[#f4f7fc] sm:text-lg"
        >
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="12" stroke="#e8c872" strokeWidth="1.6" />
            <ellipse cx="16" cy="16" rx="5.5" ry="12" stroke="#e8c872" strokeWidth="1.3" opacity="0.85" />
            <line x1="4" y1="16" x2="28" y2="16" stroke="#e8c872" strokeWidth="1.2" opacity="0.7" />
            <path d="M9 22L24 9M24 9H18.5M24 9V14.5" stroke="#f7e8b3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-display tracking-wide">AP Abroad Studies</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="focus-ring group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#d4e0f0] transition-colors hover:text-[#f7e8b3]"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#e8c872] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onBookClick}
            className="btn-gold focus-ring hidden shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold sm:inline-flex sm:text-sm"
          >
            Book Consultation{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#a8c8f0]/20 bg-[#132a4f]/80 text-[#f4f7fc] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#a8c8f0]/22 bg-[#0d2040]/96 p-4 shadow-2xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#d4e0f0] transition-colors hover:bg-[#1a3663] hover:text-[#f7e8b3]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="btn-gold mt-2 w-full cursor-pointer rounded-xl px-4 py-2.5 text-center text-sm font-semibold"
            >
              Book Consultation{savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
