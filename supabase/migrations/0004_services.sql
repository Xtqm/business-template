CREATE TABLE public.services (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    icon text,
    image_url text,
    price_range text,
    is_featured boolean DEFAULT false,
    sort_order int DEFAULT 0,
    created_at timestamptz DEFAULT now(),
    UNIQUE(business_id, slug)
);
