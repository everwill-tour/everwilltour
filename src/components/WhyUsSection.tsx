import { WHY_US_ITEMS } from '../data/everwillData';

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-light-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
            The Everwill Standard
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Why Choose Everwill Tour?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Designed around peace of mind for international travelers—from airport arrival to every
            scenic stop across the island.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_ITEMS.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
            >
              <span
                className="material-symbols-outlined text-headline-lg text-gold-dark"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">{item.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
