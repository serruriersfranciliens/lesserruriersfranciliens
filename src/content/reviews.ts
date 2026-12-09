// Client reviews: the strongest proof signal a local service site can put on a page, and the
// one that must never be invented. This list stays empty until the client supplies reviews
// that are real, attributable and publishable: a fabricated testimonial is a legal exposure
// and contradicts the very point of the exercise.
//
// When a review is added:
// - `author` is the name as the client agreed to publish it (e.g. "Claire M.");
// - `role` says who is talking, which is what makes the review useful ("Syndic bénévole,
//   copropriété de 24 lots, Paris 11e");
// - `city` is a city slug from `city-facts.ts`, to show the review on that town page only;
// - leave `source` empty unless the review is published somewhere verifiable.
export type Review = {
  author: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  body: string;
  /** City slug from `city-facts.ts`, when the review is tied to a town. */
  city?: string;
  source?: { label: string; url: string };
};

export const reviews: Review[] = [];

export const reviewsFor = (city?: string) =>
  city ? reviews.filter((r) => r.city === city) : reviews;

/** Mean rating, rounded to one decimal. `undefined` when there is nothing to average. */
export function ratingSummary(items: Review[] = reviews) {
  if (items.length === 0) return undefined;
  const total = items.reduce((sum, r) => sum + r.rating, 0);
  return { count: items.length, value: Math.round((total / items.length) * 10) / 10 };
}
