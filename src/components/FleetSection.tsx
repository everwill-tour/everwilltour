import { FLEET_VEHICLES, type FleetVehicle } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface FleetSectionProps {
  onSelectVehicle: (vehicle: FleetVehicle['value']) => void;
}

export function FleetSection({ onSelectVehicle }: FleetSectionProps) {
  return (
    <section
      id="fleet"
      className="py-16 md:py-24 bg-navy text-on-navy border-y border-gold/30"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-sm uppercase tracking-widest text-gold-bright">
            Private Chauffeur Fleet
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-navy text-balance">
            Travel in Comfort, Explore in Style
          </h2>
          <p className="font-body text-body-lg text-on-navy-muted text-pretty">
            Choose the Perfect Vehicle for Your Sri Lankan Journey.
          </p>
        </div>

        {/* THREE SEPARATE VEHICLE CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {FLEET_VEHICLES.map((vehicle) => (
            <article
              key={vehicle.id}
              className="h-full flex flex-col justify-between overflow-hidden rounded bg-navy-surface border-2 border-gold text-on-navy shadow-lg"
            >
              <div>
                <div className="h-64 overflow-hidden border-b border-gold/40">
                  <ResilientImage
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    fallbackTitle={vehicle.title}
                    darkSurface
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6 flex flex-col gap-4">
                  <header>
                    <span className="font-label text-label-sm uppercase tracking-wider text-gold-bright">
                      {vehicle.kicker}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-navy mt-1">
                      {vehicle.title}
                    </h3>
                  </header>
                  <ul className="flex flex-col gap-2.5 text-body-md text-on-navy-muted">
                    {vehicle.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <span
                          className="material-symbols-outlined text-title-md text-gold-bright shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <footer className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectVehicle(vehicle.value)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-gold-bright text-on-gold font-label text-label-lg transition-colors duration-state-change hover:bg-gold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
                >
                  <span>{vehicle.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>

        {/* Promotional Banner */}
        <div className="rounded bg-navy-elevated border border-gold p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-gold-bright uppercase tracking-wide">
              YOUR JOURNEY, YOUR CHOICE!
            </h3>
            <p className="font-body text-body-lg text-on-navy text-pretty">
              Whether you prefer a spacious Large SUV, a comfortable KDH Van or a stylish Toyota
              Prius, Everwill Tour is ready to make your Sri Lankan journey memorable.
            </p>
          </div>
          <a
            href="https://wa.me/94775077872?text=Hello%20Everwill%20Tour%2C%20I%20would%20like%20to%20book%20a%20private%20vehicle%20for%20my%20Sri%20Lanka%20trip."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-lg shrink-0 transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chat
            </span>
            <span>Book via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
