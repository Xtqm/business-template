CREATE TABLE public.leads (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    name text NOT NULL,
    email text,
    phone text,
    service_needed text,
    message text,
    source_url text,
    status text DEFAULT 'new',
    ip_address text,
    created_at timestamptz DEFAULT now()
);
