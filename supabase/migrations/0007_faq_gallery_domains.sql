CREATE TABLE public.faq_items (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    question text NOT NULL,
    answer text NOT NULL,
    is_published boolean DEFAULT true,
    sort_order int DEFAULT 0,
    created_at timestamptz DEFAULT now()
);

CREATE TABLE public.gallery_items (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    image_url text NOT NULL,
    caption text,
    is_before_after boolean DEFAULT false,
    before_url text,
    after_url text,
    sort_order int DEFAULT 0,
    created_at timestamptz DEFAULT now()
);

CREATE TABLE public.domains (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    domain text UNIQUE NOT NULL,
    is_primary boolean DEFAULT true,
    verified boolean DEFAULT false,
    created_at timestamptz DEFAULT now()
);
