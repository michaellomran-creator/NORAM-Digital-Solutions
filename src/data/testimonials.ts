export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
}

/**
 * Keep empty until genuine, verified client testimonials are provided.
 * The Testimonials section automatically hides when this array is empty.
 */
export const verifiedTestimonials: TestimonialItem[] = [];
