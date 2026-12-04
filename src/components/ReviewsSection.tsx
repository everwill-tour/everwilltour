import { useEffect, useState, type FormEvent } from 'react';
import {
  INITIAL_REVIEWS,
  REVIEW_TOUR_OPTIONS,
  type GuestReview,
} from '../data/everwillData';

const STORAGE_KEY = 'everwill_guest_reviews';

export function ReviewsSection() {
  const [savedReviews, setSavedReviews] = useState<GuestReview[]>([]);
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [tour, setTour] = useState(REVIEW_TOUR_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed
            .filter(
              (item): item is GuestReview =>
                Boolean(item && typeof item.text === 'string' && item.text.trim())
            )
            .map((item, idx) => ({
              id: item.id || `saved-${idx}`,
              name: item.name || 'Guest Traveller',
              country: item.country || 'International Guest',
              tour: item.tour || 'Sri Lanka Tour',
              rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
              text: item.text,
              verified: false,
            }));
          setSavedReviews([...valid].reverse());
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
  }, []);

  const allReviews = [...savedReviews, ...INITIAL_REVIEWS];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCountry = country.trim();
    const trimmedText = text.trim();

    if (!trimmedName || !trimmedCountry || !trimmedText) {
      setFeedback({
        type: 'error',
        message: 'Please complete your name, country, and review before posting.',
      });
      return;
    }

    const newReview: GuestReview = {
      id: `guest-${Date.now()}`,
      name: trimmedName,
      country: trimmedCountry,
      tour,
      rating,
      text: trimmedText,
      verified: false,
    };

    setSavedReviews((prev) => [newReview, ...prev]);

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const nextStorage = Array.isArray(existing) ? [...existing, newReview] : [newReview];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStorage));
    } catch {
      // Ignore storage write errors
    }

    setName('');
    setCountry('');
    setTour(REVIEW_TOUR_OPTIONS[0]);
    setRating(5);
    setText('');
    setFeedback({
      type: 'success',
      message: `Thank you, ${trimmedName}! Your review has been added above.`,
    });
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-light-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
            Guest Testimonials
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Customer Reviews
          </h2>
        </div>

        <div id="reviews-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {allReviews.map((review) => (
            <article
              key={review.id}
              className={`h-full p-6 rounded bg-light-surface-container-low border flex flex-col justify-between gap-6 ${
                review.verified ? 'border-light-outline-variant' : 'border-gold'
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const filled = starVal <= review.rating;
                      return (
                        <span
                          key={starVal}
                          className={`material-symbols-outlined text-title-md ${
                            filled ? 'text-gold-dark' : 'text-light-outline-variant'
                          }`}
                          style={{
                            fontVariationSettings: filled ? "'FILL' 1" : "'FILL' 0",
                          }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      );
                    })}
                  </div>
                  <span
                    className={`font-label text-label-sm ${
                      review.verified ? 'text-light-on-surface-variant' : 'text-gold-dark'
                    }`}
                  >
                    {review.verified ? 'Verified Guest' : 'Guest Review'}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="border-t border-light-outline-variant pt-4">
                <p className="font-title text-title-md text-light-on-surface">{review.name}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  {review.country} • {review.tour}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Write a Review Form */}
        <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-widest text-gold-dark">
              Share Your Experience
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface">Write a Review</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Travelled with Everwill Tour? Leave a review for future guests exploring Sri Lanka.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Your Name *</span>
              <input
                id="review-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah & Daniel"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Country *</span>
              <input
                id="review-country"
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="e.g. United Kingdom"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Tour Package or Vehicle
              </span>
              <select
                id="review-tour"
                value={tour}
                onChange={(e) => setTour(e.target.value)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              >
                {REVIEW_TOUR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">Your Rating *</span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Star Rating">
                {[1, 2, 3, 4, 5].map((starVal) => {
                  const active = starVal <= rating;
                  return (
                    <button
                      key={starVal}
                      type="button"
                      aria-label={`${starVal} ${starVal === 1 ? 'star' : 'stars'}`}
                      aria-pressed={active}
                      onClick={() => setRating(starVal)}
                      className={`p-1 rounded-sm hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-navy ${
                        active ? 'text-gold-dark' : 'text-light-outline-variant'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-headline-md"
                        style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="md:col-span-3 flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Your Review *</span>
              <textarea
                id="review-text"
                rows={3}
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share highlights of your Sri Lanka journey, your driver, and favorite destinations..."
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>

            <div className="md:col-span-3 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-navy text-on-navy font-label text-label-lg hover:bg-navy-elevated transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <span>Post Review</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  rate_review
                </span>
              </button>
              {feedback && (
                <p
                  role="status"
                  className={`font-body text-body-md ${
                    feedback.type === 'error' ? 'text-light-error' : 'text-light-on-surface'
                  }`}
                >
                  {feedback.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
