import { useEffect, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryItem,
} from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

type CategoryId = (typeof GALLERY_CATEGORIES)[number]['id'];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0 && visibleItems.length > 1) {
          setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0 && visibleItems.length > 1) {
          setLightboxItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || visibleItems.length === 0) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx < 0) return;
    setLightboxItem(
      visibleItems[(idx + direction + visibleItems.length) % visibleItems.length]
    );
  };

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
              Visual Journey
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Sri Lanka Gallery
            </h2>
          </div>

          {/* Interactive Filter Chips */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery Categories">
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    isActive
                      ? 'bg-navy text-on-navy'
                      : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-navy'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="relative overflow-hidden rounded border border-light-outline-variant h-64 group"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`View full photo: ${item.caption}`}
                className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.caption}
                  className={`w-full h-full object-cover ${
                    item.imagePosition || ''
                  } transition-transform duration-card-hover group-hover:scale-105`}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/80 to-transparent pt-8 p-4 text-on-navy font-label text-label-sm flex items-center justify-between gap-2">
                  <span>{item.caption}</span>
                  <span
                    className="material-symbols-outlined text-title-md text-gold-bright opacity-0 group-hover:opacity-100 transition-opacity duration-state-change shrink-0"
                    aria-hidden="true"
                  >
                    open_in_full
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-navy/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-navy-surface border border-gold/40 rounded overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gold/20 text-on-navy">
              <p className="font-label text-label-lg text-gold-bright">{lightboxItem.caption}</p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-gold/30 text-on-navy hover:border-gold-bright hover:text-gold-bright transition-colors"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="relative bg-navy aspect-[16/10] max-h-[75vh] w-full flex items-center justify-center">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                fallbackTitle={lightboxItem.caption}
                darkSurface
                className="w-full h-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy/80 border border-gold/40 text-on-navy hover:border-gold-bright flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy/80 border border-gold/40 text-on-navy hover:border-gold-bright flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
