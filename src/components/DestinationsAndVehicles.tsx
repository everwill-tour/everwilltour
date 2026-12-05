import { DESTINATIONS, Destination, IMAGES, VEHICLES, VehicleOption } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface DestinationsAndVehiclesProps {
  selectedVehicleId: string | null;
  onSelectDestination: (destination: Destination) => void;
  onSelectVehicle: (vehicle: VehicleOption) => void;
}

const VEHICLE_FEATURES = [
  {
    icon: 'airline_seat_recline_extra',
    title: 'Comfortable Leather Seats',
    description: 'Plush reclining seating with generous legroom.',
  },
  {
    icon: 'ac_unit',
    title: 'Dual-Zone Air Conditioning',
    description: 'Cool cabin climate through every tropical mile.',
  },
  {
    icon: 'luggage',
    title: 'Spacious Luggage Area',
    description: 'Effortless room for international suitcases & gear.',
  },
  {
    icon: 'shield_person',
    title: 'Professional Private Driver',
    description: 'Punctual, courteous, and exclusively yours all trip.',
  },
];

export function DestinationsAndVehicles({
  selectedVehicleId,
  onSelectDestination,
  onSelectVehicle,
}: DestinationsAndVehiclesProps) {
  return (
    <>
      {/* 4. DESTINATIONS */}
      <section id="destinations" className="bg-light-surface py-2xl lg:py-section-y border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="flex flex-col gap-sm max-w-2xl mb-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">Explore the Island</span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Iconic Sri Lankan Destinations
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              From ancient sky-high fortresses and misty tea highlands to leopard-rich national parks and golden southern
              shores.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onSelectDestination(dest)}
                className="group relative block w-full text-left aspect-[3/4] rounded-md overflow-hidden bg-navy cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ResilientImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  fallbackLabel={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover ease-card-hover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-lg flex flex-col gap-xs">
                  <span className="font-label text-label-sm uppercase text-gold-light">{dest.region}</span>
                  <h3 className="font-headline text-headline-md text-white">{dest.name}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">{dest.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR VEHICLES & TRANSPORTATION */}
      <section id="vehicles" className="bg-navy text-white py-2xl lg:py-section-y">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <span className="font-label text-label-sm uppercase text-gold-light">
                  Our Vehicles &amp; Transportation
                </span>
                <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-white text-balance">
                  Travel in Comfort, Explore Without Limits.
                </h2>
              </div>

              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                Your journey deserves more than ordinary transit. Choose from our full-size Luxury SUV, sleek Toyota
                Prius hybrid, or spacious Toyota KDH van—each driven by a dedicated, English-speaking Sri Lankan
                chauffeur.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                {VEHICLE_FEATURES.map((feat) => (
                  <div
                    key={feat.title}
                    className="flex items-start gap-md p-md rounded bg-navy-surface border border-dark-outline-variant"
                  >
                    <span className="material-symbols-outlined text-gold-light shrink-0" aria-hidden="true">
                      {feat.icon}
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-white">{feat.title}</h3>
                      <p className="font-body text-body-sm text-dark-on-surface-variant">{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-sm">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    directions_car
                  </span>
                  <span className="font-label text-label-lg">Book Your Private Ride</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-md">
              <div className="rounded-md overflow-hidden border border-gold/30 shadow-xl">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src={IMAGES.heroSuvDriver}
                    alt="Private chauffeur greeting guests beside luxury SUV"
                    fallbackLabel="Private Chauffeur Service"
                    fallbackIcon="directions_car"
                  />
                </div>
              </div>
              <div className="bg-navy-surface border border-dark-outline-variant rounded-md p-lg flex items-start gap-md">
                <span className="material-symbols-outlined text-gold-light shrink-0" aria-hidden="true">
                  local_cafe
                </span>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-lg text-white">On-Board Amenities</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                    Chilled bottled water, refreshing towels, mobile Wi-Fi hotspot, and USB charging ports included on
                    every journey.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Fleet Options: Luxury SUV, Toyota Prius, Toyota KDH */}
          <div className="mt-2xl pt-2xl border-t border-dark-outline-variant">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-lg">
              <div>
                <span className="font-label text-label-sm uppercase text-gold-light">Our Private Fleet</span>
                <h3 className="font-headline text-headline-md text-white mt-xs">Select Your Ideal Vehicle</h3>
              </div>
              <p className="font-body text-body-sm text-dark-on-surface-variant">
                All vehicles include air conditioning, full insurance, and a private chauffeur.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
              {VEHICLES.map((vehicle) => {
                const isSelected = selectedVehicleId === vehicle.id;
                return (
                  <article
                    key={vehicle.id}
                    className={`bg-navy-surface rounded-md overflow-hidden flex flex-col h-full transition-colors duration-state-change ${
                      isSelected ? 'border-2 border-gold' : 'border border-dark-outline-variant'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage
                        src={vehicle.image}
                        alt={vehicle.imageAlt}
                        fallbackLabel={vehicle.name}
                        fallbackIcon="directions_car"
                      />
                    </div>
                    <div className="p-lg flex flex-col flex-1 justify-between gap-md">
                      <div>
                        <span className="font-label text-label-sm uppercase text-gold-light">{vehicle.tag}</span>
                        <h4 className="font-title text-title-lg text-white mt-xs">{vehicle.name}</h4>
                        <p className="font-body text-body-sm text-dark-on-surface-variant mt-xs text-pretty">
                          {vehicle.description}
                        </p>
                      </div>
                      <div className="pt-sm border-t border-dark-outline-variant flex items-center justify-between text-dark-on-surface-variant">
                        <span className="font-body text-body-sm">{vehicle.capacityLabel}</span>
                        <button
                          type="button"
                          onClick={() => onSelectVehicle(vehicle)}
                          className="font-label text-label-lg text-gold-light hover:text-white transition-colors duration-state-change ease-state-change cursor-pointer"
                        >
                          {isSelected ? 'Selected ✓' : 'Select'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
