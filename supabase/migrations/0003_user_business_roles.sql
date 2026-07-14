CREATE TABLE public.user_business_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    business_id uuid REFERENCES public.businesses(id) ON DELETE CASCADE,
    role text DEFAULT 'owner',
    UNIQUE(user_id, business_id)
);
