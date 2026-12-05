import { useState } from 'react';
import { IMAGES } from '../data/everwillData';

const NAV_LINKS = [
  { href: '#about', label: 'About', mobileLabel: 'About Us' },
  { href: '#packages', label: 'Tour Packages', mobileLabel: 'Our Tour Packages' },
  { href: '#destinations', label: 'Destinations', mobileLabel: 'Destinations' },
  { href: '#vehicles', label: 'Vehicles', mobileLabel: 'Our Vehicles' },
  { href: '#gallery', label: 'Gallery', mobileLabel: 'Gallery' },
  { href: '#reviews', label: 'Reviews', mobileLabel: 'Customer Reviews' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur-sm border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl h-20 flex items-center justify-between gap-md">
        {/* Brand Mark */}
        <a href="#hero" className="flex items-center gap-sm group shrink-0">
          <img
            src={IMAGES.logo}
            alt="Everwill Tour Logo"
            referrerPolicy="no-referrer"
            className="h-12 w-auto rounded-sm border border-gold/40 object-contain"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-white tracking-wide leading-none whitespace-nowrap">
              EVERWILL TOUR
            </span>
            <span className="font-label text-label-sm uppercase text-gold-light whitespace-nowrap">
              Sri Lanka Private Tours
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-dark-on-surface-variant hover:text-gold-light transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-sm shrink-0">
          <a
            href="tel:+94775077872"
            className="hidden xl:inline-flex items-center gap-xs font-mono text-mono-md text-gold-light hover:text-white transition-colors duration-state-change ease-state-change tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              call
            </span>
            <span>+94 77 507 7872</span>
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-sm px-lg py-sm rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Book Your Journey</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-dark-outline-variant text-white hover:border-gold hover:text-gold-light transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-navy-surface border-t border-dark-outline-variant px-md py-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-md">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-white hover:text-gold-light py-xs"
              >
                {item.mobileLabel}
              </a>
            ))}
            <a
              href="tel:+94775077872"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-xs font-mono text-mono-md text-gold-light py-xs tabular-nums"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                call
              </span>
              <span>+94 77 507 7872</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center px-lg py-md rounded bg-gold text-navy font-label text-label-lg"
            >
              Book Your Journey
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
