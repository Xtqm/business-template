'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function updateBusinessSettings(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const businessId = formData.get('businessId') as string;
  
  const { data: roles } = await supabase
    .from('user_business_roles')
    .select('id')
    .eq('user_id', user.id)
    .eq('business_id', businessId)
    .single();

  if (!roles) {
    throw new Error('Unauthorized');
  }

  const updates = {
    name: formData.get('name') as string,
    industry: formData.get('industry') as string,
    tagline: formData.get('tagline') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    theme_id: formData.get('theme_id') as string,
    primary_color: formData.get('primary_color') as string,
    accent_color: formData.get('accent_color') as string,
  };

  const { error } = await supabase
    .from('businesses')
    .update(updates)
    .eq('id', businessId);

  if (error) {
    console.error('Update error:', error);
    throw new Error('Failed to update settings');
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard/settings');
}
