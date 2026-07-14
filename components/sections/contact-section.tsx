import type { SectionProps } from '@/types/sections';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from './contact-form';

export function ContactSection({ business }: SectionProps) {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get in touch with {business.name} for all your {business.industry} needs.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="flex-1 space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
              <p className="text-muted-foreground mb-8">
                Fill out the form to request a quote or ask any questions you might have.
                We&apos;ll get back to you as soon as possible.
              </p>
            </div>
            
            <div className="space-y-4">
              {business.phone && (
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-medium text-lg">Phone</h4>
                    <a href={`tel:${business.phone.replace(/[^0-9]/g, '')}`} className="text-muted-foreground hover:text-primary transition-colors">
                      {business.phone}
                    </a>
                  </div>
                </div>
              )}
              
              {business.email && (
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-medium text-lg">Email</h4>
                    <a href={`mailto:${business.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                      {business.email}
                    </a>
                  </div>
                </div>
              )}
              
              {(business.address_line1 || business.city) && (
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-medium text-lg">Location</h4>
                    <address className="text-muted-foreground not-italic">
                      {business.address_line1}<br />
                      {business.address_line2 && <>{business.address_line2}<br /></>}
                      {business.city}, {business.state} {business.zip}
                    </address>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="flex-1">
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-lg border border-border">
              <h3 className="text-2xl font-semibold mb-6">Request a Quote</h3>
              <ContactForm businessId={business.id} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
