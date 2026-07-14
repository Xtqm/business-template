import { cache } from 'react';
import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

export type Business = Database['public']['Tables']['businesses']['Row'];

export const resolveTenant = cache(async (): Promise<Business | null> => {
  const headersList = await headers();
  const slug = headersList.get('x-business-slug');
  const customDomain = headersList.get('x-custom-domain');

  const supabase = await createClient();

  if (slug) {
    const { data: business, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single();

    if (!error && business) return business;
  }

  if (customDomain) {
    const { data: domainRec, error: domainErr } = await supabase
      .from('domains')
      .select('business_id')
      .eq('domain', customDomain)
      .single();

    if (!domainErr && domainRec) {
      const { data: business, error: bizErr } = await supabase
        .from('businesses')
        .select('*')
        .eq('id', domainRec.business_id as string)
        .eq('is_active', true)
        .single();
        
      if (!bizErr && business) return business;
    }
  }

  return null;
});
