import { TOUR_PACKAGES } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="py-16 md:py-24 bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
              Curated Private Journeys
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Our Tour Packages
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Every package includes a private air-conditioned vehicle, dedicated chauffeur-guide,
              and flexible stops tailored to your travel style.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-label text-label-lg text-navy hover:text-gold-dark transition-colors duration-state-change shrink-0 whitespace-nowrap"
          >
            <span>Request a Custom Itinerary</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {TOUR_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="h-full flex flex-col justify-between overflow-hidden rounded bg-light-surface border border-light-outline-variant shadow-sm transition-transform duration-card-hover ease-card-hover hover:-translate-y-1 group"
            >
              <div>
                <div className="overflow-hidden h-60">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fallbackTitle={pkg.title}
                    className={`w-full h-full object-cover ${
                      pkg.imagePosition || ''
                    } transition-transform duration-card-hover group-hover:scale-105`}
                  />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase tracking-wider text-gold-dark">
                    {pkg.kicker}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {pkg.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {pkg.description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.title)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-navy text-on-navy font-label text-label-lg hover:bg-navy-elevated transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <span>Explore More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
