import Link from 'next/link';
import type { Business } from '@/types/sections';
import { buttonVariants } from '@/components/ui/button';

export function Navbar({ business }: { business: Business }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight">
          {business.name}
        </Link>
        
        <nav className="hidden md:flex gap-6 items-center font-medium text-sm">
          <Link href="/#services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="/#about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/#testimonials" className="hover:text-primary transition-colors">Reviews</Link>
          <Link href="/#contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>
        
        <div className="flex items-center gap-4">
          {business.phone && (
            <div className="hidden sm:block text-sm font-semibold">
              <a href={`tel:${business.phone.replace(/[^0-9]/g, '')}`} className="hover:text-primary transition-colors">
                {business.phone}
              </a>
            </div>
          )}
          <Link href="/#contact" className={buttonVariants({ size: "sm" })}>
            Get Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
