import { notFound } from 'next/navigation';
import { resolveTenant } from '@/features/businesses/resolve-tenant';
import { createClient } from '@/lib/supabase/server';
import { SECTION_REGISTRY } from '@/components/sections';
import { getTheme } from '@/features/themes/get-theme';
import type { SectionType } from '@/types/sections';

export default async function HomePage() {
  const business = await resolveTenant();

  if (!business) {
    notFound();
  }

  const supabase = await createClient();

  // Fetch all related data in parallel
  const [servicesReq, testimonialsReq, faqReq, galleryReq] = await Promise.all([
    supabase.from('services').select('*').eq('business_id', business.id).order('sort_order'),
    supabase.from('testimonials').select('*').eq('business_id', business.id).eq('is_published', true).order('sort_order'),
    supabase.from('faq_items').select('*').eq('business_id', business.id).eq('is_published', true).order('sort_order'),
    supabase.from('gallery_items').select('*').eq('business_id', business.id).order('sort_order'),
  ]);

  const services = servicesReq.data || [];
  const testimonials = testimonialsReq.data || [];
  const faqItems = faqReq.data || [];
  const galleryItems = galleryReq.data || [];

  const theme = getTheme(business.theme_id);
  const layout = theme.defaultPageLayout as SectionType[];

  return (
    <>
      {layout.map((sectionId, index) => {
        const SectionComponent = SECTION_REGISTRY[sectionId];
        if (!SectionComponent) return null;

        return (
          <SectionComponent
            key={`${sectionId}-${index}`}
            business={business}
            services={services}
            testimonials={testimonials}
            faqItems={faqItems}
            galleryItems={galleryItems}
          />
        );
      })}
    </>
  );
}
