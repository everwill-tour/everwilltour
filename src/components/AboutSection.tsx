import { ABOUT_HIGHLIGHTS, EVERWILL_IMAGES } from '../data/everwillData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-light-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative">
          <div className="overflow-hidden rounded border border-light-outline-variant aspect-[3/2]">
            <ResilientImage
              src={EVERWILL_IMAGES.about}
              alt="Everwill Tour private chauffeur welcoming international guests beside a luxury SUV in front of Sigiriya"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Private Chauffeur Welcome at Sigiriya"
            />
          </div>
          <div className="hidden sm:flex items-center gap-4 bg-navy text-on-navy border border-gold rounded p-5 mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-right-6 shadow-md max-w-xs">
            <span
              className="material-symbols-outlined text-headline-lg text-gold-bright shrink-0"
              aria-hidden="true"
            >
              verified_user
            </span>
            <div>
              <p className="font-title text-title-md text-on-navy">Private Chauffeur Service</p>
              <p className="font-label text-label-sm text-gold-bright">
                Licensed &amp; Insured Local Experts
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
              About Everwill Tour
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Experience Sri Lanka with Everwill Tour
            </h2>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Everwill Tour is a dedicated Sri Lankan private travel and chauffeur service crafted for
            international visitors who value comfort, authenticity, and effortless planning. Every
            journey is privately hosted so you can explore at your own rhythm, with insider access
            to Sri Lanka&apos;s culture, wildlife, and hidden scenic corners.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li
                key={item.title}
                className={`${
                  item.fullWidth ? 'sm:col-span-2 ' : ''
                }flex items-start gap-3 p-4 rounded bg-light-surface-container-low border border-light-outline-variant`}
              >
                <span
                  className="material-symbols-outlined text-title-lg text-gold-dark shrink-0"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">{item.title}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
