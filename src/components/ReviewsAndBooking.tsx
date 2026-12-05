import { FormEvent, useState } from 'react';
import {
  DESTINATIONS,
  GuestReview,
  IMAGES,
  REVIEW_TOUR_OPTIONS,
} from '../data/everwillData';

interface ReviewsAndBookingProps {
  reviews: GuestReview[];
  onAddReview: (review: Omit<GuestReview, 'id'>) => void;
  inquiryMessage: string;
  onInquiryMessageChange: (value: string) => void;
  activeSelectionLabel: string | null;
  onClearSelection: () => void;
}

export function ReviewsAndBooking({
  reviews,
  onAddReview,
  inquiryMessage,
  onInquiryMessageChange,
  activeSelectionLabel,
  onClearSelection,
}: ReviewsAndBookingProps) {
  // Review form state
  const [rating, setRating] = useState(5);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerOrigin, setReviewerOrigin] = useState('');
  const [reviewerTour, setReviewerTour] = useState(REVIEW_TOUR_OPTIONS[0]);
  const [reviewerComment, setReviewerComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Booking form state
  const [bookingName, setBookingName] = useState('');
  const [bookingWhatsapp, setBookingWhatsapp] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTravellers, setBookingTravellers] = useState('2');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = reviewerName.trim();
    const trimmedOrigin = reviewerOrigin.trim();
    const trimmedComment = reviewerComment.trim();
    if (!trimmedName || !trimmedOrigin || !trimmedComment) return;

    onAddReview({
      rating,
      name: trimmedName,
      origin: trimmedOrigin,
      tour: reviewerTour,
      comment: trimmedComment,
    });

    setReviewerName('');
    setReviewerOrigin('');
    setReviewerTour(REVIEW_TOUR_OPTIONS[0]);
    setReviewerComment('');
    setRating(5);
    setReviewSubmitted(true);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingWhatsapp.trim() || !bookingDate || !inquiryMessage.trim()) return;
    setBookingSubmitted(true);
    setBookingName('');
    setBookingWhatsapp('');
    setBookingDate('');
    setBookingTravellers('2');
    onInquiryMessageChange('');
    onClearSelection();
  };

  const buildWhatsAppHref = () => {
    const lines = [
      'Hello Everwill Tour!',
      bookingName.trim() ? `Name: ${bookingName.trim()}` : '',
      bookingWhatsapp.trim() ? `WhatsApp: ${bookingWhatsapp.trim()}` : '',
      bookingDate ? `Travel Date: ${bookingDate}` : '',
      `Travellers: ${bookingTravellers || '2'}`,
      inquiryMessage.trim()
        ? `Details: ${inquiryMessage.trim()}`
        : 'I would like to inquire about a private Sri Lanka tour.',
    ].filter(Boolean);
    return `https://wa.me/94775077872?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <>
      {/* 9. CUSTOMER REVIEWS */}
      <section id="reviews" className="bg-light-background py-2xl lg:py-section-y border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="flex flex-col gap-sm max-w-2xl mb-2xl">
            <span className="font-label text-label-sm uppercase text-light-secondary">Guest Stories</span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Loved by International Travelers
            </h2>
          </div>

          <div id="reviews-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-lg items-stretch">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="bg-light-surface border border-light-outline-variant rounded-md p-lg shadow-sm flex flex-col justify-between gap-lg h-full"
              >
                <div className="flex flex-col gap-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-xs" aria-label={`${review.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`material-symbols-outlined ${
                            star <= review.rating ? 'text-light-secondary' : 'text-light-outline'
                          }`}
                          style={{ fontVariationSettings: `'FILL' ${star <= review.rating ? 1 : 0}` }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
                <header className="pt-md border-t border-light-outline-variant">
                  <h3 className="font-title text-title-md text-light-on-surface">{review.name}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {review.origin} &bull; {review.tour}
                  </p>
                </header>
              </article>
            ))}
          </div>

          {/* Write a Review Form */}
          <div className="mt-2xl bg-light-surface border border-light-outline-variant rounded-md p-xl shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md mb-lg pb-md border-b border-light-outline-variant">
              <div>
                <span className="font-label text-label-sm uppercase text-light-secondary">Share Your Experience</span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-xs">Write a Guest Review</h3>
              </div>
              <div className="flex items-center gap-xs" role="group" aria-label="Select star rating">
                <span className="font-label text-label-lg text-light-on-surface-variant mr-xs">Rating:</span>
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setRating(val)}
                    aria-label={`${val} ${val === 1 ? 'star' : 'stars'}`}
                    className={`cursor-pointer ${val <= rating ? 'text-light-secondary' : 'text-light-outline'}`}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: `'FILL' ${val <= rating ? 1 : 0}` }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleReviewSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-lg text-light-on-surface">Your Name</span>
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Marco Rossi"
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-lg text-light-on-surface">City &amp; Country</span>
                <input
                  type="text"
                  required
                  value={reviewerOrigin}
                  onChange={(e) => setReviewerOrigin(e.target.value)}
                  placeholder="e.g. Milan, Italy"
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-lg text-light-on-surface">Tour Package</span>
                <select
                  value={reviewerTour}
                  onChange={(e) => setReviewerTour(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                >
                  {REVIEW_TOUR_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-3 flex flex-col gap-xs">
                <span className="font-label text-label-lg text-light-on-surface">Your Review</span>
                <textarea
                  rows={3}
                  required
                  value={reviewerComment}
                  onChange={(e) => setReviewerComment(e.target.value)}
                  placeholder="Tell future travelers about your journey, driver, and favorite Sri Lankan highlights..."
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
              </label>

              <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-md pt-xs">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
                >
                  <span className="font-label text-label-lg">Post Review</span>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    rate_review
                  </span>
                </button>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Your review appears immediately above for fellow travelers.
                </span>
              </div>
            </form>

            {reviewSubmitted && (
              <div className="mt-md p-md rounded bg-success text-on-success flex items-center gap-sm" role="status">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <p className="font-body text-body-md">
                  Thank you! Your review has been published to our guest stories.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 10. CONTACT & BOOKING */}
      <section id="contact" className="bg-light-surface py-2xl lg:py-section-y border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl">
            {/* Direct Contact Panel */}
            <div className="lg:col-span-5 bg-navy text-white rounded-md p-xl flex flex-col justify-between gap-xl">
              <div className="flex flex-col gap-md">
                <span className="font-label text-label-sm uppercase text-gold-light">Direct Concierge</span>
                <h2 className="font-headline text-headline-md text-white">Plan Your Private Sri Lanka Tour</h2>
                <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                  Reach our Sri Lanka travel specialists directly by phone or WhatsApp, or send your dates for a
                  tailored itinerary.
                </p>
              </div>

              <div className="flex flex-col gap-lg">
                <div className="flex items-start gap-md">
                  <span className="material-symbols-outlined text-gold-light shrink-0" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <p className="font-label text-label-sm uppercase text-dark-on-surface-variant">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href="tel:+94775077872"
                      className="font-mono text-mono-md text-white hover:text-gold-light transition-colors duration-state-change ease-state-change tabular-nums"
                    >
                      +94 77 507 7872
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-md">
                  <span className="material-symbols-outlined text-gold-light shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-sm uppercase text-dark-on-surface-variant">Location</p>
                    <p className="font-body text-body-md text-white">Sri Lanka</p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href="https://wa.me/94775077872"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chat
                  </span>
                  <span className="font-label text-label-lg">Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Booking Inquiry Form */}
            <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-md p-xl">
              <div className="flex flex-wrap items-start justify-between gap-sm mb-sm">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Booking &amp; Itinerary Inquiry
                </h3>
                {activeSelectionLabel && (
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="inline-flex items-center gap-xs text-body-sm font-label text-light-secondary hover:text-light-primary cursor-pointer"
                    title="Clear selected item"
                  >
                    <span>Selected: {activeSelectionLabel}</span>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      close
                    </span>
                  </button>
                )}
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant mb-lg">
                Share your preferred travel dates and group size. We respond promptly with route suggestions and
                transparent pricing.
              </p>

              <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Full Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={bookingName}
                    onChange={(e) => {
                      setBookingName(e.target.value);
                      if (bookingSubmitted) setBookingSubmitted(false);
                    }}
                    placeholder="e.g. Sophia Laurent"
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                  />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-light-on-surface">WhatsApp Number</span>
                  <input
                    type="tel"
                    name="whatsapp"
                    inputMode="tel"
                    required
                    value={bookingWhatsapp}
                    onChange={(e) => setBookingWhatsapp(e.target.value)}
                    placeholder="e.g. +44 7700 900077"
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary tabular-nums outline-none"
                  />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Travel Date</span>
                  <input
                    type="date"
                    name="travelDate"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                  />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Number of Travellers</span>
                  <input
                    type="number"
                    name="travellers"
                    min={1}
                    max={20}
                    required
                    value={bookingTravellers}
                    onChange={(e) => setBookingTravellers(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary tabular-nums outline-none"
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Message &amp; Preferred Destinations
                  </span>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={inquiryMessage}
                    onChange={(e) => onInquiryMessageChange(e.target.value)}
                    placeholder="Tell us which Sri Lankan destinations, tour packages, or vehicle preferences you have in mind..."
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-md py-sm text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                  />
                </label>

                <div className="sm:col-span-2 pt-sm flex flex-wrap items-center justify-between gap-md">
                  <div className="flex flex-wrap items-center gap-sm">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-gold text-navy hover:bg-gold-light transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
                    >
                      <span className="font-label text-label-lg">Send Booking Inquiry</span>
                      <span className="material-symbols-outlined" aria-hidden="true">
                        send
                      </span>
                    </button>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-sm px-xl py-md rounded border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        chat
                      </span>
                      <span className="font-label text-label-lg">Book via WhatsApp</span>
                    </a>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    No booking deposit required to inquire.
                  </span>
                </div>
              </form>

              {bookingSubmitted && (
                <div className="mt-lg p-md rounded bg-success text-on-success flex items-center gap-sm" role="status">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    check_circle
                  </span>
                  <p className="font-body text-body-md">
                    Thank you! Your Sri Lanka tour inquiry has been prepared. Our concierge will respond within 24
                    hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-navy text-white border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-xl pb-xl border-b border-dark-outline-variant">
            {/* Brand Column */}
            <div className="lg:col-span-4 flex flex-col gap-md">
              <div className="flex items-center gap-md">
                <img
                  src={IMAGES.logo}
                  alt="Everwill Tour Logo"
                  referrerPolicy="no-referrer"
                  className="h-20 w-auto rounded-sm border border-gold/40 object-contain"
                />
                <span className="font-headline text-title-lg text-white tracking-wide">EVERWILL TOUR</span>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-sm">
                Explore Sri Lanka with comfort, freedom and unforgettable experiences. Private luxury SUVs and trusted
                local chauffeur-guides.
              </p>
              <div className="flex items-center gap-sm pt-xs">
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-gold hover:text-gold-light transition-colors duration-state-change ease-state-change"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.35-2.05a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-gold hover:text-gold-light transition-colors duration-state-change ease-state-change"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.29-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.37v3.2h2.78V22h3.35Z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/94775077872"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-gold hover:text-gold-light transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chat
                  </span>
                </a>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <div className="lg:col-span-2 flex flex-col gap-md">
              <h3 className="font-label text-label-sm uppercase text-gold-light">Quick Links</h3>
              <ul className="flex flex-col gap-sm">
                <li>
                  <a
                    href="#about"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#packages"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                  >
                    Tour Packages
                  </a>
                </li>
                <li>
                  <a
                    href="#vehicles"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                  >
                    Our Vehicles
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                  >
                    Photo Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#reviews"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                  >
                    Guest Reviews
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                  >
                    Contact &amp; Booking
                  </a>
                </li>
              </ul>
            </div>

            {/* Popular Destinations */}
            <div className="lg:col-span-3 flex flex-col gap-md">
              <h3 className="font-label text-label-sm uppercase text-gold-light">Popular Destinations</h3>
              <ul className="grid grid-cols-2 gap-sm">
                {DESTINATIONS.map((dest) => (
                  <li key={dest.id}>
                    <a
                      href="#destinations"
                      className="font-body text-body-sm text-dark-on-surface-variant hover:text-white transition-colors duration-state-change ease-state-change"
                    >
                      {dest.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-3 flex flex-col gap-md">
              <h3 className="font-label text-label-sm uppercase text-gold-light">Contact Information</h3>
              <div className="flex flex-col gap-sm">
                <a
                  href="tel:+94775077872"
                  className="font-mono text-mono-md text-white hover:text-gold-light transition-colors tabular-nums"
                >
                  +94 77 507 7872
                </a>
                <p className="font-body text-body-sm text-dark-on-surface-variant">Sri Lanka</p>
              </div>
            </div>
          </div>

          <div className="pt-lg flex flex-col sm:flex-row items-center justify-between gap-md">
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              &copy; 2026 Everwill Tour. All rights reserved.
            </p>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Private Luxury Tours &amp; Chauffeur Services in Sri Lanka
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
