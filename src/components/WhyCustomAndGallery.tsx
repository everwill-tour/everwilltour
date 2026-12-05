import {
  CUSTOM_INTERESTS,
  GALLERY_ITEMS,
  GalleryItem,
  IMAGES,
  WHY_CHOOSE_PILLARS,
} from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface WhyCustomAndGalleryProps {
  selectedInterests: string[];
  onToggleInterest: (label: string) => void;
  onRequestPersonalizedItinerary: () => void;
  onOpenGalleryItem: (item: GalleryItem) => void;
}

export function WhyCustomAndGallery({
  selectedInterests,
  onToggleInterest,
  onRequestPersonalizedItinerary,
  onOpenGalleryItem,
}: WhyCustomAndGalleryProps) {
  return (
    <>
      {/* 6. WHY CHOOSE EVERWILL TOUR */}
      <section id="why-choose" className="bg-light-background py-2xl lg:py-section-y">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-sm mb-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">The Everwill Standard</span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Why Choose Everwill Tour
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Six pillars of private Sri Lankan hospitality designed around safety, comfort, and complete freedom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg flex flex-col gap-md"
              >
                <div className="w-12 h-12 rounded bg-navy text-gold-light flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {pillar.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMIZED TOURS */}
      <section id="custom-tours" className="relative bg-navy text-white py-2xl lg:py-section-y overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <ResilientImage
            src={IMAGES.galleryScenicRoad}
            alt="Scenic highland road in Sri Lanka"
            fallbackLabel="Sri Lankan Highlands"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-md sm:px-lg lg:px-xl text-center flex flex-col items-center gap-lg">
          <span className="font-label text-label-sm uppercase text-gold-light">Bespoke Itinerary Builder</span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-white text-balance">
            Your Dream Sri Lankan Journey Starts Here.
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
            Select the experiences you love most and our travel specialists will craft a private, day-by-day Sri Lanka
            itinerary within 24 hours.
          </p>

          {/* Interactive Interest Selector */}
          <div className="flex flex-wrap justify-center gap-sm pt-sm" role="group" aria-label="Select travel interests">
            {CUSTOM_INTERESTS.map((interest) => {
              const isSelected = selectedInterests.includes(interest.label);
              return (
                <button
                  key={interest.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onToggleInterest(interest.label)}
                  className={`px-md py-sm rounded-full border font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-gold text-navy border-gold'
                      : 'bg-navy-surface text-white border-gold/50 hover:border-gold-light'
                  }`}
                >
                  {interest.label}
                </button>
              );
            })}
          </div>

          {/* Experience Preview Images */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-md w-full pt-sm">
            {CUSTOM_INTERESTS.map((item, idx) => {
              const isSelected = selectedInterests.includes(item.label);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onToggleInterest(item.label)}
                  aria-pressed={isSelected}
                  className={`${
                    idx === CUSTOM_INTERESTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  } group relative aspect-[4/3] rounded-md overflow-hidden bg-navy-surface text-left cursor-pointer transition-all duration-state-change ${
                    isSelected ? 'ring-2 ring-gold border border-gold' : 'border border-gold/30'
                  }`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover ease-card-hover"
                  />
                  <span className="absolute inset-x-0 bottom-0 px-sm pb-sm pt-lg bg-gradient-to-t from-navy via-navy/85 to-transparent text-white font-label text-body-sm flex items-center justify-between gap-xs">
                    <span>{item.label}</span>
                    {isSelected && (
                      <span className="material-symbols-outlined text-gold-light text-base" aria-hidden="true">
                        check_circle
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-sm">
            <button
              type="button"
              onClick={onRequestPersonalizedItinerary}
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Request Personalized Itinerary</span>
              <span className="material-symbols-outlined" aria-hidden="true">
                edit_calendar
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 8. GALLERY */}
      <section id="gallery" className="bg-light-surface py-2xl lg:py-section-y">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="flex flex-col gap-sm max-w-2xl mb-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">Visual Postcards</span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Moments Across Sri Lanka
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Golden beaches, emerald peaks, wild national parks, sacred temples, and unforgettable highland roads.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenGalleryItem(item)}
                className="group relative block w-full text-left aspect-[4/3] rounded-md overflow-hidden bg-navy cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-card-hover ease-card-hover"
                />
                <span className="absolute inset-x-0 bottom-0 px-md pb-md pt-xl bg-gradient-to-t from-navy via-navy/85 to-transparent text-white font-label text-label-lg flex items-center justify-between gap-sm">
                  <span>{item.caption}</span>
                  <span
                    className="material-symbols-outlined text-gold-light opacity-0 group-hover:opacity-100 transition-opacity duration-state-change"
                    aria-hidden="true"
                  >
                    open_in_full
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
