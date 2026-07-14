import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_ROOT_DOMAIN: z.string().default('localbase.app'),
  NEXT_PUBLIC_ADMIN_DOMAIN: z.string().default('localhost:3000'),
  DEV_BUSINESS_SLUG: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  RESEND_FROM_EMAIL: z.string().optional(),
  LEAD_RATE_LIMIT_WINDOW_MINUTES: z.coerce.number().default(60),
  LEAD_RATE_LIMIT_MAX: z.coerce.number().default(5),
});

export const env = envSchema.parse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  NEXT_PUBLIC_ROOT_DOMAIN: process.env.NEXT_PUBLIC_ROOT_DOMAIN,
  NEXT_PUBLIC_ADMIN_DOMAIN: process.env.NEXT_PUBLIC_ADMIN_DOMAIN,
  DEV_BUSINESS_SLUG: process.env.DEV_BUSINESS_SLUG,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
  LEAD_RATE_LIMIT_WINDOW_MINUTES: process.env.LEAD_RATE_LIMIT_WINDOW_MINUTES,
  LEAD_RATE_LIMIT_MAX: process.env.LEAD_RATE_LIMIT_MAX,
});
