import type { Database } from './database';

export type Business = Database['public']['Tables']['businesses']['Row'];
export type Service = Database['public']['Tables']['services']['Row'];
export type Testimonial = Database['public']['Tables']['testimonials']['Row'];
export type FaqItem = Database['public']['Tables']['faq_items']['Row'];
export type GalleryItem = Database['public']['Tables']['gallery_items']['Row'];

export type SectionType =
  | 'hero'
  | 'services'
  | 'about'
  | 'testimonials'
  | 'faq'
  | 'gallery'
  | 'service-areas'
  | 'contact'
  | 'cta-banner';

export interface SectionProps {
  business: Business;
  services?: Service[];
  testimonials?: Testimonial[];
  faqItems?: FaqItem[];
  galleryItems?: GalleryItem[];
  config?: Record<string, unknown>;
}
