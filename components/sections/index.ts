import type { SectionType, SectionProps } from '@/types/sections';
import { HeroSection } from './hero-section';
import { ServicesSection } from './services-section';
import { AboutSection } from './about-section';
import { TestimonialsSection } from './testimonials-section';
import { FaqSection } from './faq-section';
import { GallerySection } from './gallery-section';
import { ServiceAreasSection } from './service-areas-section';
import { ContactSection } from './contact-section';
import { CtaBannerSection } from './cta-banner-section';

export const SECTION_REGISTRY: Record<SectionType, React.ComponentType<SectionProps>> = {
  'hero': HeroSection,
  'services': ServicesSection,
  'about': AboutSection,
  'testimonials': TestimonialsSection,
  'faq': FaqSection,
  'gallery': GallerySection,
  'service-areas': ServiceAreasSection,
  'contact': ContactSection,
  'cta-banner': CtaBannerSection,
};
