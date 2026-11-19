export type Review = {
  name: string;
  product: string;
  rating: number;
  excerpt: string;
  avatar: string;
};

export const REVIEWS: Review[] = [];

export const OVERALL_RATING = 0;
export const TOTAL_REVIEWS = REVIEWS.length;
