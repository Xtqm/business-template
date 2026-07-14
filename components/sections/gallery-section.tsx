import Image from 'next/image';
import type { SectionProps } from '@/types/sections';

export function GallerySection({ business, galleryItems = [] }: SectionProps) {
  if (!galleryItems.length) return null;

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Work</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See examples of our recent {business.industry} projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="group relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
              <Image 
                src={item.image_url} 
                alt={item.caption || "Gallery image"} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {item.caption && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                  <p className="text-white p-6 font-medium">{item.caption}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
