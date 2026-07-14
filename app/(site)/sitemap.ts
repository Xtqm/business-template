import { MetadataRoute } from 'next';
import { resolveTenant } from '@/features/businesses/resolve-tenant';
import { createClient } from '@/lib/supabase/server';
import { env } from '@/lib/env';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const business = await resolveTenant();

  if (!business) {
    return [];
  }

  const supabase = await createClient();
  const { data: domainRec } = await supabase
    .from('domains')
    .select('domain')
    .eq('business_id', business.id)
    .eq('is_primary', true)
    .single();

  const baseUrl = domainRec?.domain 
    ? `https://${domainRec.domain}` 
    : `https://${business.slug}.${env.NEXT_PUBLIC_ROOT_DOMAIN}`;

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  if (business.service_areas && business.service_areas.length > 0) {
    business.service_areas.forEach((area) => {
      const slug = area.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      routes.push({
        url: `${baseUrl}/areas/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    });
  }

  return routes;
}
