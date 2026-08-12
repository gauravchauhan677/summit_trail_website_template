import React from "react";
import Image from "next/image";
import { galleryData } from "@/data/gallery";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { MapPin, Maximize2 } from "lucide-react";

export const GalleryPreviewSection: React.FC = () => {
  return (
    <Section padding="lg">
      <Container width="2xl" className="space-y-12">
        <Heading
          eyebrow="Himalayan Gallery"
          subtitle="A glimpse into high-altitude sanctuaries, glacial lakes, and summit moments across Garhwal."
          align="center"
        >
          Captured Moments of Solitude
        </Heading>

        {/* Masonry / Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryData.map((item) => {
            const imagePath = getOptimizedImagePath(
              item.image.category,
              item.image.filename,
              1280,
              "webp"
            );

            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl overflow-hidden glass-card border border-stone-200 dark:border-stone-800 min-h-[300px] md:min-h-[360px] ${item.spanClass || ""}`}
              >
                <Image
                  src={imagePath}
                  alt={generateAltText(item.title, item.location)}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={HIMALAYAN_BLUR_DATA_URL}
                  className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/90 via-[#0B1F33]/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                  <div className="flex justify-end">
                    <span className="p-2 rounded-xl bg-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4 text-[#D9A441]" />
                    </span>
                  </div>

                  <div className="space-y-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#D9A441]/20 text-[#D9A441] border border-[#D9A441]/30 text-xs font-medium backdrop-blur-md">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-300 opacity-90 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
};
