import Image from 'next/image';
import Link from 'next/link';
import type { SectionProps } from '@/types/sections';
import { buttonVariants } from '@/components/ui/button';

export function HeroSection({ business }: SectionProps) {
  return (
    <section className="relative w-full min-h-[80vh] flex items-center bg-background text-foreground">
      {business.hero_image_url && (
        <div className="absolute inset-0 z-0">
          <Image
            src={business.hero_image_url}
            alt={business.name}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}
      
      <div className={`relative z-10 container mx-auto px-4 py-20 ${business.hero_image_url ? 'text-white' : ''}`}>
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {business.hero_headline || business.name}
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl">
            {business.hero_subheadline || business.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/#contact" className={buttonVariants({ size: "lg", className: "bg-primary text-primary-foreground hover:bg-primary/90" })}>
              Get a Free Quote
            </Link>
            <Link href="#services" className={buttonVariants({ size: "lg", variant: business.hero_image_url ? "outline" : "secondary", className: business.hero_image_url ? "text-white border-white hover:bg-white/10" : "" })}>
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
