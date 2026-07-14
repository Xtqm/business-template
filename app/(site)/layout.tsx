import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { resolveTenant } from '@/features/businesses/resolve-tenant';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export async function generateMetadata(): Promise<Metadata> {
  const business = await resolveTenant();
  
  if (!business) return {};
  
  return {
    title: {
      template: `%s | ${business.name}`,
      default: `${business.name} | ${business.tagline || business.industry}`,
    },
    description: business.tagline || `Professional ${business.industry} services by ${business.name}.`,
    icons: business.logo_url ? [{ url: business.logo_url }] : [],
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const business = await resolveTenant();

  if (!business) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar business={business} />
      <main className="flex-1">
        {children}
      </main>
      <Footer business={business} />
    </div>
  );
}
