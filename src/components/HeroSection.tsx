import { IMAGES } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="hero" className="relative bg-navy text-white overflow-hidden">
      {/* Full-Width Sri Lanka Background Photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.heroSigiriya}
          alt="Sigiriya Lion Rock fortress rising over misty emerald jungle in Sri Lanka at golden sunrise"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Sigiriya Lion Rock"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col gap-lg">
            <div className="inline-flex items-center gap-sm self-start px-md py-xs rounded-full border border-gold/40 bg-navy-surface/80">
              <span className="material-symbols-outlined text-gold-light" aria-hidden="true">
                workspace_premium
              </span>
              <span className="font-label text-label-sm uppercase text-gold-light">
                Private Chauffeur-Guided Journeys
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-white text-balance">
              Discover the Magic of Sri Lanka
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Your Journey, Our Passion – Explore the Pearl of the Indian Ocean with Everwill Tour.
            </p>

            <div className="flex flex-wrap items-center gap-md pt-sm">
              <a
                href="#packages"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Explore Tours</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-sm px-xl py-md rounded border border-gold text-white hover:bg-gold hover:text-navy transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Book Your Journey</span>
              </a>
            </div>

            {/* Key Trust Metrics */}
            <div className="grid grid-cols-3 gap-md pt-lg border-t border-dark-outline-variant/60 max-w-lg">
              <div>
                <p className="font-headline text-headline-md text-gold-light tabular-nums">100%</p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">Private Tours</p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-gold-light tabular-nums">8+</p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">Iconic Regions</p>
              </div>
              <div>
                <p className="font-headline text-headline-md text-gold-light tabular-nums">24/7</p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">Concierge Care</p>
              </div>
            </div>
          </div>

          {/* Hero Sigiriya Rock Fortress Mini Feature Card */}
          <div className="lg:col-span-5">
            <div className="bg-navy-surface/90 border border-gold/40 rounded-md overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={IMAGES.heroSigiriyaMini}
                  alt="Beautiful Sigiriya Lion Rock Fortress in Sri Lanka at golden sunrise"
                  fallbackLabel="Sigiriya Citadel"
                />
              </div>
              <div className="p-lg flex flex-col gap-xs">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-label text-label-sm uppercase text-gold-light">
                    UNESCO World Heritage
                  </span>
                  <span className="material-symbols-outlined text-gold-light" aria-hidden="true">
                    verified
                  </span>
                </div>
                <h2 className="font-title text-title-lg text-white">Sigiriya Rock Fortress</h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                  Experience Sri Lanka&apos;s iconic 5th-century sky citadel and royal gardens with your private
                  chauffeur-guide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
