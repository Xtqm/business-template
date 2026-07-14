-- Enable RLS
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_business_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faq_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.domains ENABLE ROW LEVEL SECURITY;

-- businesses
CREATE POLICY "Public read active businesses" ON public.businesses
    FOR SELECT USING (is_active = true);
CREATE POLICY "Owners can read all own businesses" ON public.businesses
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = id));
CREATE POLICY "Owners can update own businesses" ON public.businesses
    FOR UPDATE USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = id));

-- business_templates (read only for now)
CREATE POLICY "Public read templates" ON public.business_templates
    FOR SELECT USING (true);

-- user_business_roles
CREATE POLICY "Users can read own roles" ON public.user_business_roles
    FOR SELECT USING (user_id = auth.uid());

-- services
CREATE POLICY "Public read active services" ON public.services
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.businesses WHERE id = business_id AND is_active = true));
CREATE POLICY "Owners manage own services" ON public.services
    FOR ALL USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.services.business_id));

-- leads
CREATE POLICY "Anon insert leads" ON public.leads
    FOR INSERT WITH CHECK (true);
CREATE POLICY "Owners read own leads" ON public.leads
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.leads.business_id));
CREATE POLICY "Owners update own leads" ON public.leads
    FOR UPDATE USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.leads.business_id));

-- testimonials
CREATE POLICY "Public read published testimonials" ON public.testimonials
    FOR SELECT USING (is_published = true AND EXISTS (SELECT 1 FROM public.businesses WHERE id = business_id AND is_active = true));
CREATE POLICY "Owners manage own testimonials" ON public.testimonials
    FOR ALL USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.testimonials.business_id));

-- faq_items
CREATE POLICY "Public read published faq" ON public.faq_items
    FOR SELECT USING (is_published = true AND EXISTS (SELECT 1 FROM public.businesses WHERE id = business_id AND is_active = true));
CREATE POLICY "Owners manage own faq" ON public.faq_items
    FOR ALL USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.faq_items.business_id));

-- gallery_items
CREATE POLICY "Public read gallery" ON public.gallery_items
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.businesses WHERE id = business_id AND is_active = true));
CREATE POLICY "Owners manage own gallery" ON public.gallery_items
    FOR ALL USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.gallery_items.business_id));

-- domains
CREATE POLICY "Public read domains" ON public.domains
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.businesses WHERE id = business_id AND is_active = true));
CREATE POLICY "Owners manage own domains" ON public.domains
    FOR ALL USING (EXISTS (SELECT 1 FROM public.user_business_roles WHERE user_id = auth.uid() AND business_id = public.domains.business_id));
