CREATE TABLE public.testimonials (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    author_name text NOT NULL,
    author_location text,
    rating int CHECK (rating BETWEEN 1 AND 5) DEFAULT 5,
    content text NOT NULL,
    source text DEFAULT 'direct',
    is_published boolean DEFAULT true,
    sort_order int DEFAULT 0,
    created_at timestamptz DEFAULT now()
);
