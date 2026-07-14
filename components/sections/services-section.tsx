import type { SectionProps } from '@/types/sections';
import { buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import * as Icons from 'lucide-react';

export function ServicesSection({ business, services = [] }: SectionProps) {
  if (!services.length) return null;

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional {business.industry} services tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = (service.icon && service.icon in Icons ? Icons[service.icon as keyof typeof Icons] : Icons.CheckCircle) as React.ElementType;
            
            return (
              <div 
                key={service.id} 
                className={`bg-card text-card-foreground p-6 rounded-lg border ${service.is_featured ? 'border-primary ring-1 ring-primary' : 'border-border'} transition-all hover:shadow-md`}
              >
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {service.description}
                </p>
                {service.price_range && (
                  <p className="text-sm font-medium mb-4">Starting at {service.price_range}</p>
                )}
                <Link href={`/services/${service.slug}`} className={buttonVariants({ variant: "link", className: "p-0 h-auto text-primary" })}>
                  Learn more &rarr;
                </Link>
              </div>
            );
          })}
        </div>

        {services.length > 6 && (
          <div className="mt-12 text-center">
            <Link href="/#services" className={buttonVariants({ variant: "outline" })}>
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
