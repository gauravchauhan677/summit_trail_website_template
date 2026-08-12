import React from "react";
import Image from "next/image";
import { Trek } from "@/data/treks";
import { Heading } from "@/components/ui/Heading";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";

export interface GalleryGridProps {
  trek: Trek;
}

export const GalleryGrid: React.FC<GalleryGridProps> = ({ trek }) => {
  if (!trek.gallery || trek.gallery.length === 0) return null;

  return (
    <section className="space-y-6">
      <Heading eyebrow="Visual Trail" size="lg">
        Trek Photo Gallery
      </Heading>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trek.gallery.map((img, idx) => {
          const imagePath = getOptimizedImagePath(img.category, img.filename, 960, "webp");

          return (
            <div
              key={idx}
              className="group relative h-60 rounded-2xl overflow-hidden glass-card border border-stone-200 dark:border-stone-800 bg-[#0B1F33]"
            >
              <Image
                src={imagePath}
                alt={generateAltText(trek.title, img.caption || "gallery")}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
                className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out z-0"
              />

              {img.caption && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                  <p className="text-xs text-white font-medium">{img.caption}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
