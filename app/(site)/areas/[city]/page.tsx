import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { resolveTenant } from '@/features/businesses/resolve-tenant';
import { HeroSection } from '@/components/sections/hero-section';
import { ContactSection } from '@/components/sections/contact-section';

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const business = await resolveTenant();
  
  if (!business || !business.service_areas) return {};
  
  const formattedCity = city.replace(/-/g, ' ');
  const isServed = business.service_areas.some(
    area => area.toLowerCase() === formattedCity.toLowerCase()
  );
  
  if (!isServed) return {};
  
  return {
    title: `${business.industry} Services in ${formattedCity}`,
    description: `Top-rated ${business.industry.toLowerCase()} professionals serving the ${formattedCity} area. Get a free quote today!`,
  };
}

export default async function ServiceAreaPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const business = await resolveTenant();

  if (!business || !business.service_areas) {
    notFound();
  }

  // Check if city is in service areas
  const formattedCity = city.replace(/-/g, ' ');
  const isServed = business.service_areas.some(
    area => area.toLowerCase() === formattedCity.toLowerCase()
  );

  if (!isServed) {
    notFound();
  }

  // Create a localized business object for the hero section
  const localizedBusiness = {
    ...business,
    hero_headline: `${business.industry} Services in ${formattedCity}`,
    hero_subheadline: `Top-rated ${business.industry.toLowerCase()} professionals serving the ${formattedCity} area.`,
  };

  return (
    <>
      <HeroSection business={localizedBusiness} />
      
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Local {business.industry} Experts in {formattedCity}</h2>
          <p className="text-lg text-muted-foreground">
            We are proud to serve the {formattedCity} community with reliable and professional {business.industry.toLowerCase()} services. 
            Whether you need emergency assistance or routine maintenance, our team is ready to help.
          </p>
        </div>
      </section>

      <ContactSection business={business} />
    </>
  );
}
