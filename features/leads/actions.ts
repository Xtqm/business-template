'use server';

import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { sendLeadNotification } from './email';
import { env } from '@/lib/env';

export async function submitLead(formData: FormData) {
  const businessId = formData.get('businessId') as string;
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const serviceNeeded = formData.get('service_needed') as string;
  const message = formData.get('message') as string;
  const sourceUrl = formData.get('sourceUrl') as string;
  
  if (!businessId || !name) {
    return { error: 'Name and Business ID are required' };
  }

  const headersList = await headers();
  const ip = headersList.get('x-forwarded-for') || 'unknown';

  const supabase = await createClient();

  const timeWindow = new Date();
  timeWindow.setMinutes(timeWindow.getMinutes() - env.LEAD_RATE_LIMIT_WINDOW_MINUTES);

  const { count } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .eq('business_id', businessId)
    .eq('ip_address', ip)
    .gte('created_at', timeWindow.toISOString());

  if (count && count >= env.LEAD_RATE_LIMIT_MAX) {
    return { error: 'Too many requests. Please try again later.' };
  }

  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      business_id: businessId,
      name,
      email,
      phone,
      service_needed: serviceNeeded,
      message,
      source_url: sourceUrl,
      ip_address: ip,
    })
    .select()
    .single();

  if (error) {
    console.error('Error inserting lead:', error);
    return { error: 'Failed to submit request' };
  }

  const { data: business } = await supabase
    .from('businesses')
    .select('email, name')
    .eq('id', businessId)
    .single();

  if (business?.email) {
    sendLeadNotification(business.email, business.name, lead).catch(console.error);
  }

  return { success: true };
}
