"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { GalleryPhoto, GalleryCategory } from "@/data/gallery-full";
import {
  getOptimizedImagePath,
  generateAltText,
  HIMALAYAN_BLUR_DATA_URL,
} from "@/lib/image";
import { MapPin, Maximize2 } from "lucide-react";

// Dynamic Code Splitting for Lightbox modal
const LightboxModal = dynamic(
  () => import("@/components/gallery/LightboxModal").then((mod) => mod.LightboxModal),
  { ssr: false }
);

export interface GalleryPageClientProps {
  photos: GalleryPhoto[];
}

export const GalleryPageClient: React.FC<GalleryPageClientProps> = ({ photos }) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return photos;
    return photos.filter((p) => p.category === activeCategory);
  }, [photos, activeCategory]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl glass-card border border-stone-200 dark:border-stone-800 max-w-2xl mx-auto">
        {(
          [
            { id: "all", label: "All Photos" },
            { id: "summits", label: "Mountain Summits" },
            { id: "lakes", label: "Glacial Lakes" },
            { id: "camps", label: "Camp Life" },
            { id: "passes", label: "High Passes" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id as GalleryCategory)}
            className={`px-4 py-2 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeCategory === tab.id
                ? "bg-[#0B1F33] text-[#D9A441] shadow-xs"
                : "text-[var(--fg-current)] hover:text-[#1E5F74]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Masonry / Editorial Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredPhotos.map((item, idx) => {
          const imagePath = getOptimizedImagePath(
            item.image.category,
            item.image.filename,
            1280,
            "webp"
          );

          return (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className={`group relative rounded-2xl overflow-hidden glass-card border border-stone-200 dark:border-stone-800 min-h-[300px] md:min-h-[360px] cursor-pointer ${item.spanClass || ""}`}
            >
              <Image
                src={imagePath}
                alt={generateAltText(item.title, item.location)}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out z-0"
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

      {/* Code-Split Dynamic Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          photo={activePhoto}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  );
};
