import Image from 'next/image';
import type { SectionProps } from '@/types/sections';
import { CheckCircle2 } from 'lucide-react';

export function AboutSection({ business }: SectionProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const content = (business.about_content as any) || {};
  
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold">About {business.name}</h2>
            
            {content.mission && (
              <blockquote className="text-xl md:text-2xl font-medium border-l-4 border-primary pl-6 py-2 text-foreground/90 italic">
                &quot;{content.mission}&quot;
              </blockquote>
            )}
            
            {content.story && (
              <div className="text-muted-foreground prose prose-slate">
                {content.story.split('\\n').map((paragraph: string, i: number) => (
                  <p key={i} className="mb-4">{paragraph}</p>
                ))}
              </div>
            )}
            
            {Array.isArray(content.values) && content.values.length > 0 && (
              <div className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Our Values</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.values.slice(0, 4).map((value: string, i: number) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-primary h-5 w-5 flex-shrink-0" />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className="flex-1 w-full relative min-h-[400px] lg:min-h-[500px] rounded-xl overflow-hidden shadow-lg">
            {business.logo_url ? (
               <Image 
                 src={business.logo_url} 
                 alt="About us" 
                 fill 
                 className="object-cover"
               />
            ) : (
               <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                 <span className="text-4xl font-bold text-primary opacity-50">{business.name}</span>
               </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
