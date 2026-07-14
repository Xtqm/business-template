CREATE INDEX idx_businesses_slug ON public.businesses(slug);
CREATE INDEX idx_services_business_id ON public.services(business_id);
CREATE INDEX idx_leads_business_id ON public.leads(business_id);
CREATE INDEX idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX idx_testimonials_business_id ON public.testimonials(business_id);
CREATE INDEX idx_domains_domain ON public.domains(domain);
