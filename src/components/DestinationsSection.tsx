import { DESTINATIONS } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface DestinationsSectionProps {
  selectedDestinations: string[];
  onToggleDestination: (name: string) => void;
}

export function DestinationsSection({
  selectedDestinations,
  onToggleDestination,
}: DestinationsSectionProps) {
  return (
    <section id="destinations" className="py-16 md:py-24 bg-light-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
              Iconic Island Highlights
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Destinations in Sri Lanka
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              From ancient royal citadels to misty peaks and tropical southern shores, explore Sri
              Lanka&apos;s most celebrated destinations with your private chauffeur.
            </p>
          </div>
          {selectedDestinations.length > 0 && (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-navy text-on-navy font-label text-label-sm hover:bg-navy-elevated transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inquire with {selectedDestinations.length} Selected</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {DESTINATIONS.map((dest) => {
            const isSelected = selectedDestinations.includes(dest.name);
            return (
              <article
                key={dest.id}
                className={`h-full flex flex-col overflow-hidden rounded bg-light-surface border transition-colors duration-state-change group ${
                  isSelected
                    ? 'border-gold ring-1 ring-gold'
                    : 'border-light-outline-variant'
                }`}
              >
                <div className="h-52 overflow-hidden relative">
                  <ResilientImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    fallbackTitle={dest.name}
                    className="w-full h-full object-cover transition-transform duration-card-hover group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {dest.name}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {dest.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleDestination(dest.name)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-sm font-label text-label-sm transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                      isSelected
                        ? 'bg-navy text-on-navy hover:bg-navy-elevated'
                        : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-navy'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {isSelected ? 'check' : 'add'}
                    </span>
                    <span>{isSelected ? 'Added to Itinerary' : 'Add to Itinerary'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
