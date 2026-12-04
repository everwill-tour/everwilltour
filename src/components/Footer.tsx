import { EVERWILL_IMAGES } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-navy text-on-navy border-t border-gold/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 shrink-0 overflow-hidden flex items-center justify-center">
              <ResilientImage
                src={EVERWILL_IMAGES.logo}
                alt="Everwill Tour Logo"
                className="h-16 w-auto object-contain shrink-0"
                fallbackTitle="ET"
                darkSurface
              />
            </div>
            <span className="font-display text-headline-md text-on-navy tracking-wide">
              EVERWILL TOUR
            </span>
          </div>
          <p className="font-headline text-title-lg text-gold-bright italic">
            &ldquo;Discover Sri Lanka. Experience the Extraordinary.&rdquo;
          </p>
          <p className="font-body text-body-md text-on-navy-muted max-w-sm">
            Luxury private tours, airport transfers, and chauffeur-driven journeys across Sri
            Lanka.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-sm uppercase tracking-widest text-gold-bright">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2 font-body text-body-md text-on-navy-muted">
            <li>
              <a href="#home" className="hover:text-gold-bright transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-gold-bright transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#why-us" className="hover:text-gold-bright transition-colors">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-gold-bright transition-colors">
                Gallery
              </a>
            </li>
            <li>
              <a href="#reviews" className="hover:text-gold-bright transition-colors">
                Customer Reviews
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-sm uppercase tracking-widest text-gold-bright">
            Destinations &amp; Packages
          </h4>
          <ul className="flex flex-col gap-2 font-body text-body-md text-on-navy-muted">
            <li>
              <a href="#destinations" className="hover:text-gold-bright transition-colors">
                Sigiriya &amp; Dambulla
              </a>
            </li>
            <li>
              <a href="#destinations" className="hover:text-gold-bright transition-colors">
                Kandy, Ella &amp; Nuwara Eliya
              </a>
            </li>
            <li>
              <a href="#destinations" className="hover:text-gold-bright transition-colors">
                Yala, Galle &amp; Mirissa
              </a>
            </li>
            <li>
              <a href="#packages" className="hover:text-gold-bright transition-colors">
                Honeymoon &amp; Family Tours
              </a>
            </li>
            <li>
              <a href="#packages" className="hover:text-gold-bright transition-colors">
                Wildlife &amp; Beach Holidays
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-label text-label-sm uppercase tracking-widest text-gold-bright">
            Private Fleet &amp; Contact
          </h4>
          <ul className="flex flex-col gap-2 font-body text-body-md text-on-navy-muted">
            <li>
              <a href="#fleet" className="hover:text-gold-bright transition-colors">
                Large SUV With Driver
              </a>
            </li>
            <li>
              <a href="#fleet" className="hover:text-gold-bright transition-colors">
                KDH Van With Driver
              </a>
            </li>
            <li>
              <a href="#fleet" className="hover:text-gold-bright transition-colors">
                Toyota Prius With Driver
              </a>
            </li>
            <li className="pt-2">
              <a
                href="tel:+94775077872"
                className="font-mono text-mono-md text-gold-bright hover:text-on-navy transition-colors tabular-nums"
              >
                +94 77 507 7872
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-gold-bright transition-colors">
                Book Your Journey
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/20 bg-navy-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-label text-label-sm text-on-navy-muted">
          <p>© 2026 EVERWILL TOUR. All rights reserved.</p>
          <p>Sri Lanka Private Chauffeur &amp; Luxury Travel Services</p>
        </div>
      </div>
    </footer>
  );
}
