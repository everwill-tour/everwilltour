import { IMAGES, TOUR_PACKAGES, TourPackage } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface AboutAndPackagesProps {
  onDiscoverPackage: (pkg: TourPackage) => void;
}

const ABOUT_PILLARS = [
  {
    icon: 'tune',
    title: 'Personalized Tours',
    description: 'Itineraries shaped around your interests and rhythm.',
  },
  {
    icon: 'airport_shuttle',
    title: 'Comfortable Vehicles',
    description: 'Spacious, climate-controlled SUVs for long scenic drives.',
  },
  {
    icon: 'person_pin',
    title: 'Experienced Drivers',
    description: 'Licensed, multilingual professionals with deep local insight.',
  },
  {
    icon: 'favorite',
    title: 'Friendly Service',
    description: 'Warm Sri Lankan hospitality from arrival to departure.',
  },
];

export function AboutAndPackages({ onDiscoverPackage }: AboutAndPackagesProps) {
  return (
    <>
      {/* 2. ABOUT US */}
      <section id="about" className="bg-light-surface py-2xl lg:py-section-y">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-md overflow-hidden shadow-lg border border-light-outline-variant">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src={IMAGES.aboutStiltFishing}
                    alt="Iconic Sri Lankan stilt fishermen above Indian Ocean waves during golden sunshine"
                    fallbackLabel="Southern Coast Hospitality"
                  />
                </div>
                <div className="bg-navy text-white p-lg flex items-center justify-between gap-md">
                  <div>
                    <p className="font-label text-label-sm uppercase text-gold-light">
                      Authentic Island Hospitality
                    </p>
                    <p className="font-title text-title-md text-white">
                      Comfort, Freedom &amp; Unforgettable Experiences
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-gold-light" aria-hidden="true">
                    landscape
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-sm uppercase text-light-secondary">
                  About Everwill Tour
                </span>
                <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                  Your Trusted Sri Lankan Private Tour &amp; Transport Partner
                </h2>
              </div>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Everwill Tour specializes in curated, private driver-guided journeys across Sri Lanka for international
                travelers who value unhurried discovery and refined comfort.
              </p>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                From airport welcome to your final coastal sunset, our experienced local chauffeurs share hidden
                viewpoints, cultural heritage, and authentic hospitality—never rushing you on a fixed group bus
                schedule.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm">
                {ABOUT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-md p-md rounded bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <span className="material-symbols-outlined text-light-secondary shrink-0" aria-hidden="true">
                      {pillar.icon}
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">{pillar.title}</h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR TOUR PACKAGES */}
      <section id="packages" className="bg-light-background py-2xl lg:py-section-y border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-2xl">
            <div className="flex flex-col gap-sm max-w-2xl">
              <span className="font-label text-label-sm uppercase text-light-secondary">Curated Collections</span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
                Our Tour Packages
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Thoughtfully paced private itineraries combining iconic landmarks, boutique stays, and seamless
                door-to-door chauffeur transport.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change ease-state-change shrink-0 whitespace-nowrap"
            >
              <span>Request Custom Quote</span>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
            {TOUR_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="group bg-light-surface border border-light-outline-variant rounded-md overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-card-hover ease-card-hover flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fallbackLabel={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover ease-card-hover"
                  />
                </div>
                <div className="p-lg flex flex-col flex-1 justify-between gap-md">
                  <div>
                    <header className="mb-sm">
                      <span className="font-label text-label-sm uppercase text-light-secondary">{pkg.tag}</span>
                      <h3 className="font-headline text-headline-md text-light-on-surface mt-xs">{pkg.title}</h3>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{pkg.summary}</p>
                  </div>
                  <footer className="pt-md border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => onDiscoverPackage(pkg)}
                      className="inline-flex items-center gap-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
                    >
                      <span>Discover More</span>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
