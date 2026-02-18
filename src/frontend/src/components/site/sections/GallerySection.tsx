import React from 'react';
import { Section, SectionHeader } from '../SiteLayout';
import { galleryImages } from '../../../content/gallery';

export function GallerySection() {
  return (
    <Section id="gallery">
      <SectionHeader
        title="Our Space"
        subtitle="Take a look at our modern facilities and comfortable environment."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((image) => (
          <div
            key={image.id}
            className="group relative aspect-[3/2] overflow-hidden rounded-xl bg-muted"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-sm font-medium text-foreground">{image.alt}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
