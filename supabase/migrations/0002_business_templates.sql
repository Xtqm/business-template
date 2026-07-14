CREATE TABLE public.business_templates (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL,
    industry text NOT NULL,
    description text,
    config jsonb NOT NULL,
    created_at timestamptz DEFAULT now()
);
