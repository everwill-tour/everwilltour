import { EVERWILL_IMAGES } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="home" className="relative bg-navy text-on-navy overflow-hidden">
      <div className="relative min-h-[640px] lg:min-h-[720px] flex items-center">
        <div className="absolute inset-0 w-full h-full">
          <ResilientImage
            src={EVERWILL_IMAGES.hero}
            alt="Luxury Sri Lanka resort pool and pavilions overlooking Sigiriya Rock Fortress at twilight"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Sigiriya Twilight Sanctuary"
            darkSurface
          />
        </div>
        <div className="absolute inset-0 bg-navy/80 md:bg-transparent md:bg-gradient-to-r md:from-navy/95 md:via-navy/85 md:to-navy/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-px bg-gold-bright" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-widest text-gold-bright">
                Private Luxury Travel in Sri Lanka
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-navy text-balance uppercase tracking-tight">
              DISCOVER THE MAGIC OF SRI LANKA
            </h1>

            <p className="font-body text-body-lg text-on-navy-muted text-pretty max-w-prose">
              Your Journey, Our Passion. Explore the Pearl of the Indian Ocean with Everwill Tour.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#packages"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-gold-bright text-on-gold font-label text-label-lg transition-colors duration-state-change hover:bg-gold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
              >
                <span>Explore Our Tours</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm border border-gold-bright text-on-navy bg-navy/60 font-label text-label-lg transition-colors duration-state-change hover:bg-navy-elevated whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright"
              >
                <span>Book Your Journey</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Introduction Strip */}
      <div className="bg-navy-surface border-t border-gold/30">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <p className="font-headline text-headline-md text-gold-bright">
              Welcome to Everwill Tour
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-body text-body-lg text-on-navy-muted text-pretty">
              From ancient rock fortresses and misty tea highlands to golden southern shores and
              thrilling leopard safaris, discover Sri Lanka in the comfort of a private,
              air-conditioned vehicle with an experienced local chauffeur-guide dedicated entirely
              to your personalized travel experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
