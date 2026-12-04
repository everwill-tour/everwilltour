import { useEffect, useState } from 'react';
import { EVERWILL_IMAGES } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

const NAV_LINKS = [
  { href: '#about', label: 'About', mobileLabel: 'About Us' },
  { href: '#packages', label: 'Tour Packages', mobileLabel: 'Our Tour Packages' },
  { href: '#destinations', label: 'Destinations', mobileLabel: 'Destinations' },
  { href: '#fleet', label: 'Private Fleet', mobileLabel: 'Private Transportation' },
  { href: '#gallery', label: 'Gallery', mobileLabel: 'Gallery' },
  { href: '#reviews', label: 'Reviews', mobileLabel: 'Customer Reviews' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-navy border-b border-gold/30 text-on-navy">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="flex items-center gap-3 group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm"
        >
          <div className="h-14 w-14 shrink-0 overflow-hidden flex items-center justify-center">
            <ResilientImage
              src={EVERWILL_IMAGES.logo}
              alt="Everwill Tour Logo"
              className="h-14 w-auto object-contain shrink-0"
              fallbackTitle="ET"
              darkSurface
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-headline-md text-on-navy tracking-wide leading-none whitespace-nowrap">
              EVERWILL TOUR
            </span>
            <span className="font-label text-label-sm text-gold-bright uppercase tracking-widest whitespace-nowrap">
              Sri Lanka Private Tours
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-navy-muted hover:text-gold-bright transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-bright rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="tel:+94775077872"
            className="hidden xl:inline-flex items-center gap-2 font-mono text-mono-md text-gold-bright hover:text-on-navy transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">+94 77 507 7872</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-gold-bright text-on-gold font-label text-label-lg hover:bg-gold transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            <span>Book Your Journey</span>
          </a>
        </div>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-gold/40 text-on-navy hover:border-gold-bright transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-gold-bright"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-navy-surface border-t border-gold/20 px-5 py-6"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-label text-label-lg text-on-navy hover:text-gold-bright py-1 transition-colors"
              >
                {link.mobileLabel}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-gold-bright text-on-gold font-label text-label-lg mt-2 hover:bg-gold transition-colors"
            >
              <span>Book Your Journey</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
