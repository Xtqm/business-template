import Link from 'next/link';
import type { SectionProps } from '@/types/sections';
import { buttonVariants } from '@/components/ui/button';

export function CtaBannerSection({ business }: SectionProps) {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Contact us today for a free consultation and estimate for your next project.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/#contact" className={buttonVariants({ size: "lg", variant: "secondary", className: "font-semibold text-primary" })}>
            Contact Us Now
          </Link>
          {business.phone && (
            <a href={`tel:${business.phone.replace(/[^0-9]/g, '')}`} className={buttonVariants({ size: "lg", variant: "outline", className: "border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold" })}>
              Call {business.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
