import Link from 'next/link';
import type { Business } from '@/types/sections';
import { Globe } from 'lucide-react';

export function Footer({ business }: { business: Business }) {
  const socialLinks = business.social_links as Record<string, string> || {};
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="font-bold text-2xl tracking-tight mb-4 inline-block">
              {business.name}
            </Link>
            <p className="text-muted-foreground mb-6">
              {business.tagline || `Professional ${business.industry} services.`}
            </p>
            <div className="flex gap-4 text-muted-foreground">
              {socialLinks.facebook && <a href={socialLinks.facebook} target="_blank" rel="noreferrer" className="hover:text-primary" title="Facebook"><Globe size={20} /></a>}
              {socialLinks.instagram && <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-primary" title="Instagram"><Globe size={20} /></a>}
              {socialLinks.twitter && <a href={socialLinks.twitter} target="_blank" rel="noreferrer" className="hover:text-primary" title="Twitter"><Globe size={20} /></a>}
              {socialLinks.linkedin && <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary" title="LinkedIn"><Globe size={20} /></a>}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/#testimonials" className="hover:text-primary transition-colors">Testimonials</Link></li>
              <li><Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/#services" className="hover:text-primary transition-colors">All Services</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <address className="not-italic space-y-2 text-muted-foreground">
              {business.address_line1 && <p>{business.address_line1}</p>}
              {business.city && <p>{business.city}, {business.state} {business.zip}</p>}
              {business.phone && (
                <p className="pt-2">
                  <a href={`tel:${business.phone.replace(/[^0-9]/g, '')}`} className="hover:text-primary transition-colors">
                    {business.phone}
                  </a>
                </p>
              )}
              {business.email && (
                <p>
                  <a href={`mailto:${business.email}`} className="hover:text-primary transition-colors">
                    {business.email}
                  </a>
                </p>
              )}
            </address>
          </div>
        </div>
        
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} {business.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
