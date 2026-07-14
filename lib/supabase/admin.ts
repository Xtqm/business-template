import 'server-only';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { env } from '../env';
import type { Database } from '@/types/database';

export function createAdminClient() {
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn("SUPABASE_SERVICE_ROLE_KEY is not set. Admin client will use ANON privileges or fail RLS.");
  }

  return createSupabaseClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  );
}
