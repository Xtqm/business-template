import { MetadataRoute } from 'next';
import { resolveTenant } from '@/features/businesses/resolve-tenant';
import { createClient } from '@/lib/supabase/server';
import { env } from '@/lib/env';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const business = await resolveTenant();

  if (!business) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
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

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
