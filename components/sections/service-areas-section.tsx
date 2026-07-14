import Link from 'next/link';
import type { SectionProps } from '@/types/sections';
import { MapPin } from 'lucide-react';

export function ServiceAreasSection({ business }: SectionProps) {
  if (!business.service_areas || business.service_areas.length === 0) return null;

  return (
    <section id="service-areas" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Areas We Serve</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Providing top-quality {business.industry} services across these locations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {business.service_areas.map((area, index) => {
              const slug = area.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
              return (
                <li key={index}>
                  <Link 
                    href={`/areas/${slug}`}
                    className="flex items-center gap-2 p-4 rounded-lg bg-card text-card-foreground border border-border hover:border-primary hover:shadow-sm transition-all"
                  >
                    <MapPin className="text-primary h-5 w-5 flex-shrink-0" />
                    <span className="font-medium">{area}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
