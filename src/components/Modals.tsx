import { useEffect } from 'react';
import { GalleryItem, TourPackage } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

interface PackageDetailModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
  onInquirePackage: (pkg: TourPackage) => void;
}

export function PackageDetailModal({ pkg, onClose, onInquirePackage }: PackageDetailModalProps) {
  useEffect(() => {
    if (!pkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pkg, onClose]);

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md bg-navy/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full shrink-0 bg-navy">
          <ResilientImage src={pkg.image} alt={pkg.imageAlt} fallbackLabel={pkg.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close package details"
            className="absolute top-md right-md w-10 h-10 rounded-full bg-navy/85 text-white border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-lg">
            <span className="font-label text-label-sm uppercase text-gold-light">{pkg.tag}</span>
            <h2 id="package-modal-title" className="font-headline text-headline-lg-mobile md:text-headline-lg text-white">
              {pkg.title}
            </h2>
          </div>
        </div>

        <div className="p-lg sm:p-xl overflow-y-auto flex flex-col gap-lg">
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{pkg.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md bg-light-surface-container-low border border-light-outline-variant rounded p-md">
            <div>
              <p className="font-label text-label-sm uppercase text-light-secondary">Duration</p>
              <p className="font-title text-title-md text-light-on-surface mt-xs">{pkg.duration}</p>
            </div>
            <div>
              <p className="font-label text-label-sm uppercase text-light-secondary">Ideal For</p>
              <p className="font-title text-title-md text-light-on-surface mt-xs">{pkg.idealFor}</p>
            </div>
            <div className="sm:col-span-2 pt-sm border-t border-light-outline-variant">
              <p className="font-label text-label-sm uppercase text-light-secondary">Private Route</p>
              <p className="font-body text-body-md text-light-on-surface mt-xs">
                {pkg.route.join(' \u2192 ')}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-title text-title-md text-light-on-surface mb-sm">Curated Highlights</h3>
            <ul className="flex flex-col gap-sm">
              {pkg.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-sm font-body text-body-md text-light-on-surface-variant">
                  <span className="material-symbols-outlined text-light-secondary shrink-0 text-xl" aria-hidden="true">
                    check_circle
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-md">
            <span className="font-body text-body-sm text-light-on-surface-variant">{pkg.includedVehicle}</span>
            <button
              type="button"
              onClick={() => onInquirePackage(pkg)}
              className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Request Quote for This Tour</span>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GalleryLightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightboxModal({ item, onClose, onPrev, onNext }: GalleryLightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-md bg-navy/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-navy-surface border border-gold/40 rounded-md overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[16/10] w-full bg-navy">
          <ResilientImage src={item.image} alt={item.imageAlt} fallbackLabel={item.caption} />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="absolute top-md right-md w-10 h-10 rounded-full bg-navy/85 text-white border border-gold/40 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            close
          </span>
        </button>

        <div className="p-lg flex items-center justify-between gap-md">
          <div>
            <p className="font-label text-label-sm uppercase text-gold-light">{item.location}</p>
            <h3 className="font-headline text-headline-md text-white">{item.caption}</h3>
          </div>
          <div className="flex items-center gap-sm">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="w-10 h-10 rounded border border-dark-outline-variant text-white hover:border-gold hover:text-gold-light flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="w-10 h-10 rounded border border-dark-outline-variant text-white hover:border-gold hover:text-gold-light flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
