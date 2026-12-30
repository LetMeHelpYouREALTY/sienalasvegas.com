/**
 * Client testimonial data shared between ReviewsSection (client component)
 * and Server Components that need to emit matching Review schema (e.g. the
 * homepage). Kept in a plain module (no "use client") so Server Components
 * can safely import the data and helper functions without crossing the
 * client/server module boundary.
 */

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  image?: string;
  imageAlt?: string;
  date?: string;
}

export const defaultReviews: Review[] = [];

/**
 * Helper to convert reviews to schema format for the ReviewSchema component
 * Use with: <ReviewSchema reviews={getReviewSchemaData(reviews)} />
 */
export function getReviewSchemaData(reviews: Review[]) {
  return reviews.map((review) => ({
    author: review.name,
    rating: review.rating,
    text: review.text,
    date: review.date,
    image: review.image,
  }));
}
