import { useState, type FormEvent } from 'react';
import type { FleetVehicle } from '../data/everwillData';

interface ContactSectionProps {
  preferredDestinations: string;
  preferredVehicle: FleetVehicle['value'];
  onChangeDestinations: (value: string) => void;
  onChangeVehicle: (value: FleetVehicle['value']) => void;
}

interface SubmittedInquiry {
  name: string;
  vehicle: FleetVehicle['value'];
  whatsappUrl: string;
}

export function ContactSection({
  preferredDestinations,
  preferredVehicle,
  onChangeDestinations,
  onChangeVehicle,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [travellers, setTravellers] = useState('');
  const [duration, setDuration] = useState('');
  const [requirements, setRequirements] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);

  const buildWhatsAppUrl = () => {
    const parts = [
      `Hello Everwill Tour, my name is ${fullName.trim() || 'a traveler'}.`,
      `I am inquiring about: ${preferredDestinations.trim() || 'a Sri Lanka Private Tour'} with a ${preferredVehicle}.`,
    ];
    if (arrivalDate) parts.push(`Arrival Date: ${arrivalDate}.`);
    if (travellers) parts.push(`Travellers: ${travellers}.`);
    if (duration.trim()) parts.push(`Duration: ${duration.trim()}.`);
    if (email.trim()) parts.push(`Email: ${email.trim()}.`);
    if (whatsapp.trim()) parts.push(`WhatsApp: ${whatsapp.trim()}.`);
    if (requirements.trim()) parts.push(`Notes: ${requirements.trim()}.`);

    return `https://wa.me/94775077872?text=${encodeURIComponent(parts.join(' '))}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = whatsapp.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setErrorMsg('Please enter a valid WhatsApp phone number (at least 7 digits).');
      return;
    }

    setSubmitted({
      name: trimmedName,
      vehicle: preferredVehicle,
      whatsappUrl: buildWhatsAppUrl(),
    });
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Contact Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
              Plan Your Sri Lanka Trip
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Contact &amp; Booking
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Share your travel dates, preferred destinations, and vehicle choice. Our team will
              reply promptly with a tailored itinerary and transparent private tour quote.
            </p>
          </div>

          <div className="p-6 rounded bg-navy text-on-navy border border-gold flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <span
                className="material-symbols-outlined text-headline-md text-gold-bright shrink-0"
                aria-hidden="true"
              >
                phone_in_talk
              </span>
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-gold-bright">
                  Direct Phone &amp; WhatsApp
                </p>
                <a
                  href="tel:+94775077872"
                  className="font-mono text-title-lg text-on-navy hover:text-gold-bright transition-colors duration-state-change tabular-nums"
                >
                  +94 77 507 7872
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span
                className="material-symbols-outlined text-headline-md text-gold-bright shrink-0"
                aria-hidden="true"
              >
                schedule
              </span>
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-gold-bright">
                  24/7 International Support
                </p>
                <p className="font-body text-body-md text-on-navy-muted">
                  Fast replies for airport pickups, custom tours, and multi-day chauffeur bookings.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/94775077872?text=Hello%20Everwill%20Tour%2C%20I%20would%20like%20to%20inquire%20about%20a%20private%20Sri%20Lanka%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chat
              </span>
              <span>Chat on WhatsApp (+94 77 507 7872)</span>
            </a>
          </div>
        </div>

        {/* Right Booking Form */}
        <div className="lg:col-span-7 bg-light-surface rounded border border-light-outline-variant p-6 md:p-10 shadow-sm">
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Full Name *</span>
              <input
                id="full-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Email Address *
              </span>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                WhatsApp Number *
              </span>
              <input
                id="whatsapp"
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+1 234 567 8900"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Arrival Date</span>
              <input
                id="arrival-date"
                type="date"
                value={arrivalDate}
                onChange={(e) => setArrivalDate(e.target.value)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Number of Travellers
              </span>
              <input
                id="travellers"
                type="number"
                min={1}
                max={30}
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                placeholder="e.g. 2 Adults"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Tour Duration</span>
              <input
                id="duration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 7 Days / 6 Nights"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Preferred Destinations
              </span>
              <input
                id="preferred-destinations"
                type="text"
                value={preferredDestinations}
                onChange={(e) => onChangeDestinations(e.target.value)}
                placeholder="e.g. Sigiriya, Kandy, Ella, Yala, Mirissa"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Preferred Vehicle
              </span>
              <select
                id="preferred-vehicle"
                value={preferredVehicle}
                onChange={(e) => onChangeVehicle(e.target.value as FleetVehicle['value'])}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              >
                <option value="Large SUV">Large SUV (With Driver)</option>
                <option value="KDH Van">KDH Van (With Driver)</option>
                <option value="Toyota Prius">Toyota Prius (With Driver)</option>
              </select>
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Additional Requirements
              </span>
              <textarea
                id="requirements"
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Tell us about hotel style, airport pickup time, child seats, or special occasions..."
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-navy text-on-navy font-label text-label-lg hover:bg-navy-elevated transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <span>Send Inquiry</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp Instant Quote</span>
              </a>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="sm:col-span-2 p-4 rounded bg-light-surface-container border border-light-error text-light-error font-body text-body-md"
              >
                {errorMsg}
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="sm:col-span-2 p-4 rounded bg-light-primary-container border border-navy text-light-on-primary-container font-body text-body-md"
              >
                Thank you, <strong>{submitted.name}</strong>. Your inquiry for{' '}
                <strong>{submitted.vehicle}</strong> has been prepared. For an instant response,{' '}
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold"
                >
                  send these details directly on WhatsApp (+94 77 507 7872)
                </a>
                .
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
