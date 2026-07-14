import type { SectionProps } from '@/types/sections';
import { Star } from 'lucide-react';

export function TestimonialsSection({ testimonials = [] }: SectionProps) {
  if (!testimonials.length) return null;

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our customers have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-card text-card-foreground p-8 rounded-lg shadow-sm border border-border">
              <div className="flex text-accent mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    fill={i < (testimonial.rating || 5) ? 'currentColor' : 'none'} 
                    className={i < (testimonial.rating || 5) ? 'text-accent' : 'text-muted'}
                  />
                ))}
              </div>
              <p className="text-lg italic mb-6 text-foreground/90">&quot;{testimonial.content}&quot;</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{testimonial.author_name}</div>
                  {testimonial.author_location && (
                    <div className="text-sm text-muted-foreground">{testimonial.author_location}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
